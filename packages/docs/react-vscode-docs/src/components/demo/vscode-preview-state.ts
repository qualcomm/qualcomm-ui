import {atom, createStore} from "jotai"

const themeAtom = atom("dark-modern")
const fontSizeAtom = atom("13")

export const previewThemeAtom = atom(
  (get) => get(themeAtom),
  (_get, set, theme: string) => {
    set(themeAtom, theme)
    void fetch("/action/set-preview-theme", {body: theme, method: "POST"})
  },
)

export const previewFontSizeAtom = atom(
  (get) => get(fontSizeAtom),
  (_get, set, fontSize: string) => {
    set(fontSizeAtom, fontSize)
    void fetch("/action/set-preview-font-size", {
      body: fontSize,
      method: "POST",
    })
  },
)

export function createPreviewStore(theme: string, fontSize: string) {
  const store = createStore()
  store.set(themeAtom, theme)
  store.set(fontSizeAtom, fontSize)
  return store
}
