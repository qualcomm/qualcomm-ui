export interface HostTheme {
  id: string
  label: string
}

export type WebviewMessage =
  | {type: "ready"}
  | {theme: string; type: "set-theme"}

export type ExtensionMessage =
  | {theme?: string; themes?: HostTheme[]; type: "host-ready"}
  | {theme: string; type: "theme-changed"}
  | {text: string; type: "theme-error"}

/**
 * Validate incoming messages before allowing them to trigger extension work.
 */
export function readWebviewMessage(value: unknown): WebviewMessage | undefined {
  if (!value || typeof value !== "object" || !("type" in value)) {
    return undefined
  }
  if (value.type === "ready") {
    return {type: "ready"}
  }
  if (
    value.type === "set-theme" &&
    "theme" in value &&
    typeof value.theme === "string" &&
    value.theme.length <= 256 &&
    value.theme.trim()
  ) {
    return {theme: value.theme, type: "set-theme"}
  }
  return undefined
}

/**
 * Resolve the sample's message protocol without exposing extension APIs to React.
 */
export function respondToWebviewMessage(
  value: unknown,
): ExtensionMessage | undefined {
  const message = readWebviewMessage(value)
  if (!message) {
    return undefined
  }
  if (message.type === "ready") {
    return {type: "host-ready"}
  }
  return undefined
}

export function isExtensionMessage(value: unknown): value is ExtensionMessage {
  if (!value || typeof value !== "object" || !("type" in value)) {
    return false
  }
  return (
    (value.type === "host-ready" &&
      (!("theme" in value) || typeof value.theme === "string") &&
      (!("themes" in value) ||
        (Array.isArray(value.themes) && value.themes.every(isHostTheme)))) ||
    (value.type === "theme-changed" &&
      "theme" in value &&
      typeof value.theme === "string") ||
    (value.type === "theme-error" &&
      "text" in value &&
      typeof value.text === "string" &&
      value.text.length <= 200)
  )
}

export function isHostTheme(value: unknown): value is HostTheme {
  return (
    !!value &&
    typeof value === "object" &&
    "id" in value &&
    typeof value.id === "string" &&
    !!value.id &&
    "label" in value &&
    typeof value.label === "string" &&
    !!value.label
  )
}
