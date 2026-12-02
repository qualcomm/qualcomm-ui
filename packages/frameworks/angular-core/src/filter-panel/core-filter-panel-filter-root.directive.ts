// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {booleanAttribute, computed, Directive, input} from "@angular/core"

import type {SignalifyInput} from "@qualcomm-ui/angular-core/signals"
import type {FilterDefinition} from "@qualcomm-ui/core/filters"
import type {RenderStrategyApiProps} from "@qualcomm-ui/core/presence"
import type {Booleanish} from "@qualcomm-ui/utils/coercion"

import {CoreFilterPanelFilterRootBaseDirective} from "./core-filter-panel-filter-root-base.directive"

/**
 * Provides one filter's state to its parts, and expands and collapses its
 * content. Expanded by default. Hidden when `filter` is missing.
 */
@Directive()
export class CoreFilterPanelFilterRootDirective<
  TDef extends FilterDefinition = FilterDefinition,
>
  extends CoreFilterPanelFilterRootBaseDirective<TDef>
  implements SignalifyInput<RenderStrategyApiProps>
{
  /**
   * Whether to defer creating content until the first expansion.
   * Apply `shouldRender()` from the content directive to its template.
   *
   * @default false
   */
  readonly lazyMount = input<boolean, Booleanish>(false, {
    transform: booleanAttribute,
  })

  /**
   * Whether to destroy content after the collapse animation finishes.
   * Apply `shouldRender()` from the content directive to its template.
   *
   * @default false
   */
  readonly unmountOnExit = input<boolean, Booleanish>(false, {
    transform: booleanAttribute,
  })

  protected override readonly renderStrategy = computed(() => ({
    lazyMount: this.lazyMount(),
    unmountOnExit: this.unmountOnExit(),
  }))
}
