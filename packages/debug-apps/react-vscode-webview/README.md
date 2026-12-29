# QUI React VS Code Webview Sample

Preview the implemented typography and color utilities.

## Setup

Use Node.js 24.5 or newer and the repository's pnpm version. Run from the repository root:

```shell
pnpm install
pnpm build:react
```

Run `pnpm build:react` again after library changes.

## Browser development

```shell
pnpm react-vscode-webview dev
```

Vite runs on port 3410 with live updates. Themes and VS Code messages are simulated.

## VS Code webview

```shell
pnpm react-vscode-webview open:vscode
```

Builds the debug app and opens the actual VS Code webview. Use **Debug controls** to view how theme and font size affects components.

Set `VSCODE_TEST_VERSION` to choose a VS Code release; the default is `stable`.
