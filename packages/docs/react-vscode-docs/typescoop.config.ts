import type {BuildOptions, ImportResolverFn} from "@qualcomm-ui/typescoop"

const resolveTopLevelCodeSplitPackage: ImportResolverFn = (params) => {
  const {name, namespace, packageName, packagePath} = params
  const subModule = packagePath.split("/")[1]
  const statement = `import {${namespace ?? name}} from "${packageName}/${subModule}"`
  return namespace
    ? [statement, `// ${namespace}.${name}`].join("\n")
    : statement
}

const pkgImportResolvers: Record<string, ImportResolverFn> = {
  "@qualcomm-ui/core": resolveTopLevelCodeSplitPackage,
  "@qualcomm-ui/dom": resolveTopLevelCodeSplitPackage,
  "@qualcomm-ui/react-core": resolveTopLevelCodeSplitPackage,
  "@qualcomm-ui/react-vscode": resolveTopLevelCodeSplitPackage,
  "@qualcomm-ui/utils": resolveTopLevelCodeSplitPackage,
  "@qualcomm-ui/vscode-core": resolveTopLevelCodeSplitPackage,
  "@types/react": ({name}) => `import {${name}} from "react"`,
}

export default {
  importResolver: (params) => pkgImportResolvers[params.packageName]?.(params),
  prettyJson: true,
  referenceLinks: {Codicon: "/components/icon#icon-search"},
  tsconfig: "tsconfig.typescoop.json",
} satisfies BuildOptions
