import type {ReactElement, ReactNode} from "react"

import {useAtom} from "jotai"

import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

import {VscodePreviewControls} from "../demo/vscode-preview-controls"

import {previewThemeAtom} from "./vscode-preview-theme"
import {useTypographyPreview} from "./vscode-typography-preview"

export function VscodeDocsTable({
  children,
  controls,
}: {
  children: ReactNode
  controls: {fontSize?: boolean; theme?: boolean}
}): ReactElement {
  const [theme, setTheme] = useAtom(previewThemeAtom)
  const {fontSize, setFontSize} = useTypographyPreview()

  return (
    <Table.Root className="mdx" size="sm">
      {controls.theme || controls.fontSize ? (
        <TableToolbar.Root>
          <TableToolbar.End>
            <VscodePreviewControls
              fontSize={controls.fontSize ? fontSize : undefined}
              onFontSizeChange={setFontSize}
              onThemeChange={setTheme}
              theme={controls.theme ? theme : undefined}
            />
          </TableToolbar.End>
        </TableToolbar.Root>
      ) : null}
      <Table.ScrollContainer>
        <Table.Table className="mdx">{children}</Table.Table>
      </Table.ScrollContainer>
    </Table.Root>
  )
}
