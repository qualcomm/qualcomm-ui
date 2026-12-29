import type {ReactElement} from "react"

import {Table} from "@qualcomm-ui/react/table"

import {VscodeColorPreview} from "./vscode-color-preview"
import {VscodeDocsTable} from "./vscode-docs-table"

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
  return (
    <div className="vscode-preview-table vscode-color-table">
      <VscodeDocsTable controls={{theme: true}}>
        <Table.Header className="mdx">
          <Table.Row className="mdx">
            <Table.HeaderCell>{roleHeading}</Table.HeaderCell>
            <Table.HeaderCell>Preview</Table.HeaderCell>
            <Table.HeaderCell>CSS variable</Table.HeaderCell>
            <Table.HeaderCell>Tailwind utility</Table.HeaderCell>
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
