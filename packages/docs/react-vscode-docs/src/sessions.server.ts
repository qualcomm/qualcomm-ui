import {createCookie} from "react-router"

export const themeCookie = createCookie("app-theme", {
  // one year
  maxAge: 31449600,
})

export const previewThemeCookie = createCookie("vscode-preview-theme", {
  // one year
  maxAge: 31449600,
})

export const previewFontSizeCookie = createCookie("vscode-preview-font-size", {
  // one year
  maxAge: 31449600,
})
