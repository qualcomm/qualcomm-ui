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
    id: "troubleshooting",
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
        children: [{id: "overview"}, {id: "core"}],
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
  knowledge: {
    baseUrl: "https://react-table.qui.qualcomm.com",
    exclude: ["installation.mdx"],
    pageIdPrefix: "table-",
  },
  navConfig,
  pageDirectory: "routes",
  pageTimestampMetadata: "user-and-timestamp",
  typeDocProps: ".typescoop/type-data.json",
} satisfies QuiDocsConfig
