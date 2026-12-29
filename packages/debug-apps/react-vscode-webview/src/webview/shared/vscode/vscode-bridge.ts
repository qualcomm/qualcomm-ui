import {
  respondToWebviewMessage,
  type WebviewMessage,
} from "../../../shared/messages"

interface VsCodeApi {
  postMessage(message: WebviewMessage): void
}

declare global {
  function acquireVsCodeApi(): VsCodeApi
}

export const isBrowserPreview = typeof acquireVsCodeApi === "undefined"

function createBrowserPreview(): VsCodeApi {
  return {
    postMessage: (message) => {
      const response = respondToWebviewMessage(message)
      if (response) {
        window.postMessage(response, window.location.origin)
      }
    },
  }
}

/**
 * Acquire once outside React rendering, including StrictMode's repeated mounts.
 * The API object stays module-local and is never attached to window.
 */
export const vscode = isBrowserPreview
  ? createBrowserPreview()
  : acquireVsCodeApi()
