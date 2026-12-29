import {Icon} from "@qualcomm-ui/react-vscode/icon"

import "./icon-example-demo.css"

export function IconExampleDemo() {
  return (
    <div className="qui-vscode vscode-preview icon-example-preview">
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <Icon icon="search" />
          <span className="icon-label">Default (16px)</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon icon="folder" size={24} />
          <span className="icon-label">24px</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon icon="link-external" size="inherit" />
          <span className="icon-label">Inherited</span>
        </div>
      </div>
    </div>
  )
}
