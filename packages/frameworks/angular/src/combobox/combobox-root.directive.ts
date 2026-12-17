// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {computed, Directive, inject, input} from "@angular/core"

import {
  CoreComboboxRootDirective,
  provideComboboxContext,
} from "@qualcomm-ui/angular-core/combobox"
import type {LucideIconOrString} from "@qualcomm-ui/angular-core/lucide"
import {normalizeProps} from "@qualcomm-ui/angular-core/machine"
import {providePresenceContext} from "@qualcomm-ui/angular-core/presence"
import type {SignalifyInput} from "@qualcomm-ui/angular-core/signals"
import {
  provideQdsInputContext,
  QdsInputContextService,
  useQdsInputPropsContext,
} from "@qualcomm-ui/angular/input"
import {createQdsInputApi} from "@qualcomm-ui/qds-core/input"
import {
  createQdsSelectApi,
  type QdsSelectApi,
  type QdsSelectApiProps,
  type QdsSelectSelectionIndicator,
  type QdsSelectSize,
} from "@qualcomm-ui/qds-core/select"
import type {Explicit} from "@qualcomm-ui/utils/guard"

import {
  provideQdsComboboxContext,
  QdsComboboxContextService,
} from "./qds-combobox-context.service"

@Directive({
  providers: [
    provideComboboxContext(),
    provideQdsComboboxContext(),
    provideQdsInputContext(),
    providePresenceContext(),
  ],
  selector: "[q-combobox-root]",
  standalone: false,
})
export class ComboboxRootDirective
  extends CoreComboboxRootDirective
  implements SignalifyInput<QdsSelectApiProps>
{
  /**
   * {@link https://lucide.dev lucide icon}, positioned at the start of the control element.
   */
  readonly icon = input<LucideIconOrString>()

  /**
   * Visual indicator style for selected items. Use "checkbox" for multi-select
   * with always-visible checkboxes on the left, or "checkmark" for a checkmark
   * icon on the right that only appears when selected.
   *
   * @default 'checkmark'
   */
  readonly selectionIndicator = input<QdsSelectSelectionIndicator>("checkmark")

  /**
   * The size of the combobox and its elements. Governs properties like font size,
   * item padding, and icon sizes.
   *
   * @default 'md'
   */
  readonly size = input<QdsSelectSize>()

  protected readonly qdsComboboxService = inject(QdsComboboxContextService)
  protected readonly qdsInputService = inject(QdsInputContextService)

  protected readonly inputPropsContext = useQdsInputPropsContext({
    optional: true,
  })

  /**
   * The input's own size, falling back to the size set by a surrounding
   * component, such as a table toolbar.
   */
  protected readonly resolvedSize = computed(
    () => this.size() ?? this.inputPropsContext?.()?.size,
  )

  override ngOnInit() {
    this.trackBindings.extendWith(
      computed(() => this.qdsComboboxService.context().getRootBindings()),
    )

    this.qdsComboboxService.init(
      computed<QdsSelectApi>(() =>
        createQdsSelectApi(
          {
            selectionIndicator: this.selectionIndicator(),
            size: this.resolvedSize(),
          } satisfies Explicit<QdsSelectApiProps>,
          normalizeProps,
        ),
      ),
    )

    this.qdsInputService.init(
      computed(() =>
        createQdsInputApi(
          {
            size: this.resolvedSize(),
            startIcon: this.icon(),
          },
          normalizeProps,
        ),
      ),
    )

    super.ngOnInit()
  }
}
