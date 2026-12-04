import type {ReactElement} from "react"

import {useAtom} from "jotai"

import {Table} from "@qualcomm-ui/react/table"

import {VscodePreviewControls} from "../demo/vscode-preview-controls"

import {VscodeColorPreview} from "./vscode-color-preview"
import {VscodeDocsTable} from "./vscode-docs-table"
import {previewThemeAtom} from "./vscode-preview-theme"

export interface VscodeColorData {
  role: string
  utility: string
  variable: string
}

export function VscodeColorTable({
  data,
  roleHeading = "Role",
}: {
  data: readonly VscodeColorData[]
  roleHeading?: string
}): ReactElement {
  const [theme, setTheme] = useAtom(previewThemeAtom)

  return (
    <div className="vscode-preview-table vscode-color-table">
      <VscodePreviewControls onThemeChange={setTheme} theme={theme} />
      <VscodeDocsTable>
        <Table.Header className="mdx">
          <Table.Row className="mdx">
            <Table.HeaderCell className="mdx">{roleHeading}</Table.HeaderCell>
            <Table.HeaderCell className="mdx">Preview</Table.HeaderCell>
            <Table.HeaderCell className="mdx">CSS variable</Table.HeaderCell>
            <Table.HeaderCell className="mdx">
              Tailwind utility
            </Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body className="mdx">
          {data.map(({role, utility, variable}) => (
            <Table.Row key={variable} className="mdx">
              <Table.Cell className="mdx">{role}</Table.Cell>
              <Table.Cell className="mdx">
                <VscodeColorPreview variable={variable} />
              </Table.Cell>
              <Table.Cell className="mdx">
                <code className="mdx">{variable}</code>
              </Table.Cell>
              <Table.Cell className="mdx">
                <code className="mdx">{utility}</code>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </VscodeDocsTable>
    </div>
  )
}
