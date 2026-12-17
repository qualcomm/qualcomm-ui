// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Component, input} from "@angular/core"

import type {LucideIconOrString} from "@qualcomm-ui/angular-core/lucide"
import {provideRadioItemContext} from "@qualcomm-ui/angular-core/radio"

import {SegmentGroupItemRootDirective} from "./segment-group-item-root.directive"

/**
 * A segment group item with its icon, text, and hidden input. Apply to a
 * `<label>` element.
 */
@Component({
  host: {
    "[attr.aria-label]": "undefined",
    "[attr.aria-labelledby]": "undefined",
  },
  providers: [provideRadioItemContext()],
  selector: "[q-segment-group-item]",
  standalone: false,
  template: `
    <ng-content select="[q-start-icon]">
      @if (icon()) {
        <svg [qIcon]="icon()!"></svg>
      }
    </ng-content>
    <span q-segment-group-item-text><ng-content /></span>
    <ng-content select="[q-segment-group-hidden-input]">
      <input
        q-segment-group-hidden-input
        [aria-label]="ariaLabel()"
        [aria-labelledby]="ariaLabelledby()"
      />
    </ng-content>
  `,
})
export class SegmentGroupItemComponent extends SegmentGroupItemRootDirective {
  /**
   * Accessible label applied to the generated hidden input. Required when the
   * item only renders an icon.
   */
  readonly ariaLabel = input<string | undefined>(undefined, {
    alias: "aria-label",
  })

  /**
   * ID reference for an external element that labels the generated hidden
   * input. If the item has text content, omit this input.
   */
  readonly ariaLabelledby = input<string | undefined>(undefined, {
    alias: "aria-labelledby",
  })

  /**
   * Icon, positioned before the item text if there is one.
   */
  readonly icon = input<LucideIconOrString>()
}
