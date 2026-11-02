// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactElement, useMemo, useState} from "react"

import {
  bindingRenderProp,
  type BindingRenderProp,
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {
  type DemoSettings,
  type DocsRuntimeContextValue,
  DocsRuntimeProvider,
  type PackageManager,
  type RouteDemoState,
  useDocsManifestContext,
  DocsPageProvider,
  type DocsPageContextValue,
} from "@qualcomm-ui/react-mdx/context"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {MdxProvider} from "../mdx-provider.js"
import type {DocsLayoutSettings} from "../types.js"

export interface RootProps
  extends
    Omit<ElementRenderProp<"div">, "children">,
    Omit<DocsLayoutSettings, "rootBreadcrumb" | "header" | "footer"> {
  /**
   * React {@link https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children children} prop.
   */
  children: BindingRenderProp<DocsPageContextValue>
}

export function Root({
  children,
  demoSettings: demoSettingsProp,
  demoState: demoStateProp,
  docProps,
  hideToc,
  layoutComponents,
  mdxComponents,
  navDensity = "compact",
  onDemoSettingsChange,
  onDemoStateChange,
  onPackageManagerChange,
  packageManager: packageManagerProp = "npm",
  pathname,
  renderLink,
  ssrUserAgent,
  tocHighlightStrategy = "nearest",
  ...props
}: RootProps): ReactElement {
  const [mainContentElement, setMainContentElement] =
    useState<HTMLElement | null>(null)
  const [packageManager, setPackageManager] =
    useState<PackageManager>(packageManagerProp)
  const [demoState, setDemoState] = useState<RouteDemoState>(
    demoStateProp || {},
  )
  const [demoSettings, setDemoSettings] = useState<DemoSettings>(
    demoSettingsProp || {transformTailwindClasses: false},
  )

  const {exports, navItems, openApiNav, pageDocProps, pageMap, typeRefs} =
    useDocsManifestContext()

  const mdxDocsContextValue: DocsRuntimeContextValue = useMemo(
    () => ({
      demoSettings,
      demoState,
      docProps,
      layoutComponents,
      packageManager,
      renderLink,
      setDemoSettings: (updaterOrValue) => {
        const nextState =
          typeof updaterOrValue === "function"
            ? updaterOrValue(demoSettings)
            : updaterOrValue
        setDemoSettings(nextState)
        onDemoSettingsChange?.(nextState)
      },
      setPackageManager: (nextState) => {
        setPackageManager(nextState)
        onPackageManagerChange?.(nextState)
      },
      ssrUserAgent,
      tocHighlightStrategy,
      updateDemoState: (routeUrl, demoId, entry) => {
        setDemoState((prevState) => {
          const state = prevState[routeUrl] ?? {}
          const demos = state[demoId] ?? {}
          const nextState = {
            ...prevState,
            [routeUrl]: {
              ...state,
              [demoId]: {
                ...demos,
                ...entry,
              },
            },
          }
          onDemoStateChange?.(nextState)
          return nextState
        })
      },
    }),
    [
      demoSettings,
      demoState,
      docProps,
      onDemoSettingsChange,
      layoutComponents,
      onDemoStateChange,
      onPackageManagerChange,
      packageManager,
      renderLink,
      ssrUserAgent,
      tocHighlightStrategy,
    ],
  )

  const layoutContext: DocsPageContextValue = useMemo(() => {
    const pageData = pageMap[pathname]
    const toc = pageData?.toc ?? []
    const showToc = !!toc.length && !pageData?.hideToc && !hideToc
    const hidePageLinks = pageData?.hidePageLinks || false
    const hideSideNav = pageData?.hideSideNav || false
    const pageExport =
      !!exports?.enabled && !!exports.pathnames?.includes(pathname)

    const pageProps = pageDocProps?.[pathname] || {}

    const openApiPathname = Object.keys(openApiNav ?? {}).find(
      (key) => pathname === key || pathname.startsWith(`${key}/`),
    )

    return {
      hidePageLinks,
      hideSideNav,
      mainContentElement,
      navDensity,
      navItems: openApiPathname ? openApiNav![openApiPathname] : navItems,
      pageExport,
      pageFrontmatter: pageData?.data ?? {},
      pageMap,
      pageProps,
      pathname,
      setMainContentElement,
      showToc,
      toc,
      typeRefs,
    }
  }, [
    exports,
    hideToc,
    navDensity,
    mainContentElement,
    navItems,
    openApiNav,
    pageDocProps,
    pageMap,
    pathname,
    typeRefs,
  ])

  const mergedProps = mergeProps(
    {
      className: "qui-docs__root",
      "data-nav-density": navDensity,
      "data-pathname": pathname,
    },
    props,
  )

  return (
    <DocsRuntimeProvider value={mdxDocsContextValue}>
      <MdxProvider components={mdxComponents} pathname={pathname}>
        <DocsPageProvider value={layoutContext}>
          <PolymorphicElement as="div" {...mergedProps}>
            {bindingRenderProp(children, layoutContext, {
              forwardPropsToClone: false,
            })}
          </PolymorphicElement>
        </DocsPageProvider>
      </MdxProvider>
    </DocsRuntimeProvider>
  )
}
