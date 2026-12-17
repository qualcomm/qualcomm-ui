import type {ReactElement} from "react"

import {Portal} from "@qualcomm-ui/react-core/portal"
import {Menu} from "@qualcomm-ui/react/menu"

import {vscodePreviewThemes} from "../../themes/preview-themes"

interface Props {
  onThemeChange: (theme: string) => void
  theme: string
}

export function VscodeThemeSelector({
  onThemeChange,
  theme,
}: Props): ReactElement {
  const currentLabel = vscodePreviewThemes.find(({id}) => id === theme)?.label

  return (
    <Menu.Root size="sm">
      <Menu.Trigger>
        <Menu.Button
          aria-label={`VS Code theme: ${currentLabel}`}
          emphasis="neutral"
          size="sm"
          variant="ghost"
        >
          {currentLabel}
        </Menu.Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.ItemGroup>
              <Menu.ItemGroupLabel>VS Code theme</Menu.ItemGroupLabel>
              {vscodePreviewThemes.map(({id, label}) => (
                <Menu.CheckboxItem
                  key={id}
                  checked={theme === id}
                  onCheckedChange={() => onThemeChange(id)}
                  value={id}
                >
                  <Menu.ItemLabel>{label}</Menu.ItemLabel>
                  <Menu.ItemIndicator />
                </Menu.CheckboxItem>
              ))}
            </Menu.ItemGroup>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  )
}
