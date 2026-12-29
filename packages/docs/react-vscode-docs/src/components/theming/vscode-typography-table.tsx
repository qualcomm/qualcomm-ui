import type {ReactNode} from "react"

import {Table} from "@qualcomm-ui/react/table"

import {VscodeDocsTable} from "./vscode-docs-table"
import {TypographySize} from "./vscode-typography-preview"

export interface VscodeTypographyData {
  size: number
  utility: string
  variable: string
  weight?: number
}

export function VscodeTypographyTable({
  data,
  showWeight = true,
}: {
  data: readonly VscodeTypographyData[]
  showWeight?: boolean
}): ReactNode {
  return (
    <div className="vscode-preview-table vscode-typography-table">
      <VscodeDocsTable controls={{fontSize: true}}>
        <Table.Header className="mdx">
          <Table.Row className="mdx">
            <Table.HeaderCell>Tailwind class</Table.HeaderCell>
            <Table.HeaderCell>CSS variable</Table.HeaderCell>
            <Table.HeaderCell>
              Size at <TypographySize size={13} /> base
            </Table.HeaderCell>
            {showWeight ? <Table.HeaderCell>Weight</Table.HeaderCell> : null}
          </Table.Row>
        </Table.Header>
        <Table.Body className="mdx">
          {data.map(({size, utility, variable, weight}) => (
            <Table.Row key={variable} className="mdx">
              <Table.Cell className="mdx">
                <code className="mdx">{utility}</code>
              </Table.Cell>
              <Table.Cell className="mdx">
                <code className="mdx">{variable}</code>
              </Table.Cell>
              <Table.Cell className="mdx">
                <TypographySize size={size} />
              </Table.Cell>
              {showWeight ? (
                <Table.Cell className="mdx">{weight}</Table.Cell>
              ) : null}
            </Table.Row>
          ))}
        </Table.Body>
      </VscodeDocsTable>
    </div>
  )
}
