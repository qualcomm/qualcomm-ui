import {extensions, workspace} from "vscode"

import {type HostTheme, isHostTheme} from "../shared/messages"

/** Read the themes available in this VS Code installation, including built-ins. */
export function getHostThemes(): HostTheme[] {
  const themes = new Map<string, HostTheme>()
  for (const extension of extensions.all) {
    const manifest: unknown = extension.packageJSON
    if (
      !manifest ||
      typeof manifest !== "object" ||
      !("contributes" in manifest)
    ) {
      continue
    }
    const {contributes} = manifest
    if (
      !contributes ||
      typeof contributes !== "object" ||
      !("themes" in contributes) ||
      !Array.isArray(contributes.themes)
    ) {
      continue
    }
    for (const contribution of contributes.themes as unknown[]) {
      if (
        !contribution ||
        typeof contribution !== "object" ||
        !("label" in contribution) ||
        typeof contribution.label !== "string"
      ) {
        continue
      }
      const id =
        "id" in contribution && typeof contribution.id === "string"
          ? contribution.id
          : contribution.label
      const theme = {
        id,
        label: contribution.label.startsWith("%") ? id : contribution.label,
      }
      if (isHostTheme(theme)) {
        themes.set(id, theme)
      }
    }
  }
  return [...themes.values()].sort((first, second) =>
    first.label.localeCompare(second.label),
  )
}

export function getCurrentTheme(themes: readonly HostTheme[]): string {
  const current = workspace
    .getConfiguration("workbench")
    .get<string>("colorTheme", "")
  return (
    themes.find(({id, label}) => id === current || label === current)?.id ??
    current
  )
}
