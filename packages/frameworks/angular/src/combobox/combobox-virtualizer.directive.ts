// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  afterNextRender,
  DestroyRef,
  Directive,
  effect,
  inject,
  Injector,
  type OnInit,
  Renderer2,
  TemplateRef,
  ViewContainerRef,
} from "@angular/core"

import {
  ANGULAR_VIRTUALIZER_INSTANCE_TOKEN,
  type AngularVirtualizer,
} from "@qualcomm-ui/angular-core/virtual"

import {ComboboxVirtualContentDirective} from "./combobox-virtual-content.directive"

@Directive({
  selector: "[comboboxVirtualizer]",
  standalone: false,
})
export class ComboboxVirtualizerDirective implements OnInit {
  private templateRef = inject(TemplateRef)
  private viewContainerRef = inject(ViewContainerRef)
  private virtualizer = inject(ANGULAR_VIRTUALIZER_INSTANCE_TOKEN)
  private renderer = inject(Renderer2)
  private destroyRef = inject(DestroyRef)
  private content = inject(ComboboxVirtualContentDirective)
  private injector = inject(Injector)

  /**
   * Rows render inside a sticky layer that stays pinned to the visible area, so
   * when the browser scrolls ahead of the next render (scrollbar drag, fast
   * wheel), the previous rows stay on screen instead of leaving a blank list.
   */
  private layer: HTMLElement = this.renderer.createElement("div")

  constructor() {
    this.renderer.setStyle(this.layer, "height", "0")
    this.renderer.setStyle(this.layer, "position", "sticky")
    this.renderer.setStyle(this.layer, "top", "0")
    const moveLayer = (offset: number) =>
      this.renderer.setStyle(
        this.layer,
        "transform",
        `translateY(${-offset}px)`,
      )
    effect(() => moveLayer(this.virtualizer.scrollOffset() ?? 0))
    this.content.scrollOffsetListeners.add(moveLayer)
    this.destroyRef.onDestroy(() => {
      this.content.scrollOffsetListeners.delete(moveLayer)
      this.layer.remove()
    })
  }

  static ngTemplateContextGuard(
    _dir: ComboboxVirtualizerDirective,
    _ctx: unknown,
  ): _ctx is {$implicit: AngularVirtualizer<any, any>; index: number} {
    return true
  }

  ngOnInit() {
    const view = this.viewContainerRef.createEmbeddedView(this.templateRef, {
      $implicit: this.virtualizer,
    })
    /**
     * The rows move into the layer only after the first render: moving them
     * earlier would make the DOM disagree with the server-rendered markup, and
     * hydration would fail. `afterNextRender` never runs on the server.
     */
    afterNextRender(
      () => {
        const anchor = this.viewContainerRef.element.nativeElement
        this.renderer.insertBefore(
          this.renderer.parentNode(anchor),
          this.layer,
          anchor,
        )
        for (const node of view.rootNodes) {
          this.renderer.appendChild(this.layer, node)
        }
      },
      {injector: this.injector},
    )
  }
}
