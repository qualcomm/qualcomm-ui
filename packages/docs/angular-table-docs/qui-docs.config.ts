import type {NavConfig, QuiDocsConfig} from "@qualcomm-ui/mdx-vite"

const navConfig: NavConfig[] = [
  {
    hidden: true,
    hideBreadcrumbs: true,
    hidePageLinks: true,
    hideSideNav: true,
    hideToc: true,
    id: "_index",
  },
  {
    id: "installation",
  },
  {
    children: [
      {
        id: "overview",
      },
      {
        id: "column-definitions",
      },
      {
        id: "data",
      },
      {
        id: "table-state",
      },
      {
        id: "row-models",
      },
      {
        id: "rows",
      },
      {
        id: "cells",
      },
      {
        id: "header-groups",
      },
      {
        id: "headers",
      },
      {
        id: "columns",
      },
      {
        id: "table-rendering",
      },
    ],
    expanded: true,
    id: "guides",
    title: "Guides",
  },
  {
    children: [
      {
        id: "table-composition",
      },
      {
        id: "generic-table-abstractions",
      },
      {
        id: "reusable-columns",
      },
      {
        id: "state-and-workflows",
      },
      {
        id: "loading-and-empty-states",
      },
    ],
    expanded: true,
    id: "best-practices",
    title: "Best Practices",
  },
  {
    expanded: false,
    id: "feature-guides",
    title: "Feature Guides",
  },
  {
    expanded: true,
    id: "features",
    title: "Feature Examples",
  },
  {
    expanded: true,
    id: "components",
  },
  {
    children: [
      {
        children: [{id: "core"}],
        id: "features",
      },
    ],
    expanded: true,
    id: "api",
    title: "API",
  },
]

export default {
  appDirectory: "src",
  /*
   * Angular demos are built and copied to the public directory. The
   * angularDemoPlugin handles hot reloading when this happens, so we ignore the
   * dist directory to prevent the docsPlugin from reloading in response to the same
   * changes.
   */
  hotUpdateIgnore: /angular-demo-module|public/,
  knowledge: {
    baseUrl: "https://angular-table.qui.qualcomm.com",
    exclude: ["installation.mdx"],
    pageIdPrefix: "table",
  },
  navConfig,
  pageDirectory: "routes",
  pageTimestampMetadata: "user-and-timestamp",
  typeDocProps: ".typescoop/type-data.json",
} satisfies QuiDocsConfig
