import {randomBytes} from "node:crypto"
import {writeFile} from "node:fs/promises"
import {
  commands,
  ConfigurationTarget,
  type ExtensionContext,
  Uri,
  ViewColumn,
  window,
  workspace,
} from "vscode"

import {readWebviewMessage} from "../shared/messages"

import {getCurrentTheme, getHostThemes} from "./themes"
import {getWebviewContent} from "./webview-content"

export function activate(context: ExtensionContext): void {
  context.subscriptions.push(
    commands.registerCommand("quiReactVscode.openSample", () => {
      const resourceRoot = Uri.joinPath(context.extensionUri, "dist", "webview")
      const panel = window.createWebviewPanel(
        "quiReactVscode.sample",
        "QUI React VS Code Sample",
        ViewColumn.One,
        {enableScripts: true, localResourceRoots: [resourceRoot]},
      )
      const themes = getHostThemes()
      const sendTheme = () =>
        panel.webview.postMessage({
          theme: getCurrentTheme(themes),
          type: "theme-changed",
        })
      const themeListener = window.onDidChangeActiveColorTheme(() => {
        void sendTheme()
      })
      const receiver = panel.webview.onDidReceiveMessage(
        async (value: unknown) => {
          const message = readWebviewMessage(value)
          if (message?.type === "ready") {
            await panel.webview.postMessage({
              theme: getCurrentTheme(themes),
              themes,
              type: "host-ready",
            })
            const readyPath = process.env.QUI_WEBVIEW_READY_FILE
            if (readyPath) {
              await writeFile(readyPath, "ready\n")
            }
            return
          }
          if (message?.type === "set-theme") {
            if (!themes.some(({id}) => id === message.theme)) {
              await panel.webview.postMessage({
                text: "Choose a theme from the available list.",
                type: "theme-error",
              })
              return
            }
            try {
              await workspace
                .getConfiguration("workbench")
                .update("colorTheme", message.theme, ConfigurationTarget.Global)
              await sendTheme()
            } catch {
              await panel.webview.postMessage({
                text: "Unable to change the VS Code theme.",
                type: "theme-error",
              })
            }
          }
        },
      )
      panel.onDidDispose(() => {
        receiver.dispose()
        themeListener.dispose()
      })
      context.subscriptions.push(panel)
      panel.webview.html = getWebviewContent({
        cspSource: panel.webview.cspSource,
        nonce: randomBytes(16).toString("hex"),
        scriptUri: panel.webview
          .asWebviewUri(Uri.joinPath(resourceRoot, "webview.js"))
          .toString(),
        styleUri: panel.webview
          .asWebviewUri(Uri.joinPath(resourceRoot, "webview.css"))
          .toString(),
      })
    }),
  )
  void commands.executeCommand("quiReactVscode.openSample")
}
