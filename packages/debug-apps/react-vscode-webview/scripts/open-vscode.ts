import {downloadAndUnzipVSCode} from "@vscode/test-electron"
import {execFile, spawn} from "node:child_process"
import {mkdir, open, readdir, readFile, rm, writeFile} from "node:fs/promises"
import {basename, relative, resolve, sep} from "node:path"
import {setTimeout as delay} from "node:timers/promises"
import {promisify} from "node:util"

const sampleRoot = resolve(import.meta.dirname, "..")
const cachePath = resolve(sampleRoot, ".vscode-test")
const userDataPath = resolve(cachePath, "manual-user-data")
const logPath = resolve(cachePath, "manual-launch.log")
const pidPath = resolve(cachePath, "vscode.pid")
const runCommand = promisify(execFile)
const sampleArgs = [
  `--user-data-dir=${userDataPath}`,
  `--extensionDevelopmentPath=${sampleRoot}`,
]
const sampleCommandSuffix = ` ${sampleArgs
  .map((arg) =>
    process.platform === "win32" && /\s/.test(arg) ? `"${arg}"` : arg,
  )
  .join(" ")}`

function runPowerShell(command: string) {
  return runCommand("powershell.exe", [
    "-NoProfile",
    "-NonInteractive",
    "-Command",
    `$ErrorActionPreference = 'Stop'; [Console]::OutputEncoding = [Text.Encoding]::UTF8; ${command}`,
  ])
}

async function stopPreviousSample(executable: string): Promise<void> {
  let record: string
  try {
    record = (await readFile(pidPath, "utf8")).trim()
  } catch (error) {
    if (hasErrorCode(error, "ENOENT")) {
      return
    }
    throw error
  }
  const pid = Number(record.split("\n")[0])
  if (!Number.isSafeInteger(pid) || pid <= 1) {
    return
  }
  if (!(await isSampleProcess(pid, executable))) {
    return
  }
  console.log(`Stopping the previous QUI sample (PID ${pid}).`)
  if (process.platform === "win32") {
    // Let VS Code shut down its webview and release the profile before reuse.
    await runPowerShell(
      `$sample = Get-Process -Id ${pid} -ErrorAction SilentlyContinue; if ($sample -and !$sample.HasExited) { [void]$sample.CloseMainWindow(); if (!$sample.WaitForExit(5000)) { throw 'The previous QUI sample did not exit within 5 seconds.' } }`,
    )
    return
  }
  try {
    process.kill(pid, "SIGTERM")
  } catch (error) {
    if (!hasErrorCode(error, "ESRCH")) {
      throw error
    }
  }
  const deadline = Date.now() + 5000
  while (await isSampleProcess(pid, executable)) {
    if (Date.now() >= deadline) {
      throw new Error("The previous QUI sample did not exit within 5 seconds.")
    }
    await delay(100)
  }
}

async function isSampleProcess(
  pid: number,
  executable: string,
): Promise<boolean> {
  const [binaryNameOrPath, commandLine] = (await getSampleProcess(pid)) ?? []
  if (!binaryNameOrPath || !commandLine?.endsWith(sampleCommandSuffix)) {
    return false
  }
  if (process.platform !== "win32") {
    return binaryNameOrPath === basename(executable)
  }
  const [install, ...binary] = relative(cachePath, binaryNameOrPath).split(sep)
  const [, ...expectedBinary] = relative(cachePath, executable).split(sep)
  return (
    relative(executable, binaryNameOrPath) === "" ||
    (install.startsWith("vscode-") &&
      binary.join(sep) === expectedBinary.join(sep))
  )
}

async function getSampleProcess(
  pid: number,
): Promise<[binaryNameOrPath: string, commandLine: string] | undefined> {
  if (process.platform === "win32") {
    const {stdout} = await runPowerShell(
      `$sample = Get-CimInstance Win32_Process -Filter 'ProcessId = ${pid}'; if ($sample.ExecutablePath -and $sample.CommandLine) { $sample.ExecutablePath; $sample.CommandLine }`,
    )
    const [executable, commandLine] = stdout.trim().split(/\r?\n/)
    return [executable, commandLine]
  }
  try {
    const [name, commandLine] = await Promise.all(
      ["ucomm=", "args="].map(async (column) => {
        const {stdout} = await runCommand("ps", [
          "-ww",
          "-p",
          String(pid),
          "-o",
          column,
        ])
        return stdout.trim()
      }),
    )
    return [name, commandLine]
  } catch (error) {
    if (
      hasErrorCode(error, 1) &&
      error &&
      typeof error === "object" &&
      "stderr" in error &&
      error.stderr === ""
    ) {
      return undefined
    }
    throw error
  }
}

function hasErrorCode(error: unknown, code: number | string): boolean {
  return (
    !!error &&
    typeof error === "object" &&
    "code" in error &&
    error.code === code
  )
}

async function pruneUnusedInstalls(executable: string): Promise<void> {
  const [activeFolder] = relative(cachePath, executable).split(sep)
  if (!activeFolder.startsWith("vscode-")) {
    return
  }

  for (const entry of await readdir(cachePath, {withFileTypes: true})) {
    if (
      !entry.isDirectory() ||
      !entry.name.startsWith("vscode-") ||
      entry.name === activeFolder
    ) {
      continue
    }

    const installPath = resolve(cachePath, entry.name)
    try {
      await rm(installPath, {force: true, recursive: true})
    } catch (error) {
      if (!hasErrorCode(error, "ENOENT")) {
        console.warn(
          "Could not remove VS Code cache folder %s:",
          installPath,
          error,
        )
      }
    }
  }
}

await mkdir(userDataPath, {recursive: true})
const readyPath = resolve(userDataPath, "webview-ready")
const executable = await downloadAndUnzipVSCode({
  cachePath,
  version: process.env.VSCODE_TEST_VERSION ?? "stable",
})
await stopPreviousSample(executable)
await rm(readyPath, {force: true})
const log = await open(logPath, "a")
try {
  const child = spawn(
    executable,
    [
      "--new-window",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-extensions",
      "--disable-updates",
      "--disable-workspace-trust",
      "--skip-welcome",
      "--skip-release-notes",
      ...sampleArgs,
    ],
    {
      detached: true,
      env: {...process.env, QUI_WEBVIEW_READY_FILE: readyPath},
      stdio: ["ignore", log.fd, log.fd],
    },
  )
  await new Promise<void>((resolve, reject) => {
    child.once("error", reject)
    child.once("spawn", resolve)
  })
  if (!child.pid) {
    throw new Error("VS Code started without a process ID.")
  }
  child.unref()
  const deadline = Date.now() + 30_000
  while (true) {
    if (child.exitCode !== null || child.signalCode !== null) {
      throw new Error(
        `VS Code exited before the webview opened. See ${logPath}`,
      )
    }
    try {
      if ((await readFile(readyPath, "utf8")).trim() === "ready") {
        break
      }
    } catch (error) {
      if (!hasErrorCode(error, "ENOENT")) {
        throw error
      }
    }
    if (Date.now() >= deadline) {
      throw new Error(
        `The webview did not become ready within 30 seconds. See ${logPath}`,
      )
    }
    await delay(100)
  }
  await writeFile(pidPath, `${child.pid}\n`)
} finally {
  await log.close()
}
console.log("Opened the QUI React VS Code sample for manual testing.")
console.log(
  "Use the VS Code theme selector inside the webview to switch themes.",
)
console.log(`Startup logs: ${logPath}`)
await pruneUnusedInstalls(executable).catch((error: unknown) => {
  console.warn("Could not clean up the VS Code cache:", error)
})
