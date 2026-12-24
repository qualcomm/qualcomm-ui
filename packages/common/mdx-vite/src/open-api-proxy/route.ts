// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {quiDocsConfig} from "@qualcomm-ui/docs-plugin/config"

import {createOpenApiProxy} from "./open-api-proxy.js"

const proxy = createOpenApiProxy({
  allowedServers: quiDocsConfig.openApi?.proxy?.allowedServers ?? [],
})

/**
 * The route action `withOpenApiRoutes` mounts when the qui-docs config sets
 * `openApi.proxy`.
 */
export function action({request}: {request: Request}): Promise<Response> {
  return proxy(request)
}
