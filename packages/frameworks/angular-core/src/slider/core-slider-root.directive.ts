// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {DOCUMENT} from "@angular/common"
import {
  afterNextRender,
  computed,
  Directive,
  ElementRef,
  inject,
  input,
  type OnInit,
  output,
} from "@angular/core"
import type {ControlValueAccessor} from "@angular/forms"

import {useId, useIsMounted} from "@qualcomm-ui/angular-core/common"
import {AbstractBaseListCollectionFormControlDirective} from "@qualcomm-ui/angular-core/input"
import {
  normalizeProps,
  useMachine,
  useTrackBindings,
} from "@qualcomm-ui/angular-core/machine"
import type {SignalifyInput} from "@qualcomm-ui/angular-core/signals"
import {
  createSliderApi,
  type FocusChangeDetails,
  type SliderApiProps,
  sliderMachine,
  type SliderSchema,
  type ValueChangeDetails,
  type ValueTextDetails,
} from "@qualcomm-ui/core/slider"
import {trackElementRect} from "@qualcomm-ui/dom/dom-query"
import {observeChildren} from "@qualcomm-ui/dom/query"
import type {Direction} from "@qualcomm-ui/utils/direction"
import {isEqual} from "@qualcomm-ui/utils/equal"
import type {Explicit} from "@qualcomm-ui/utils/guard"
import type {Machine} from "@qualcomm-ui/utils/machine"
import {pick} from "@qualcomm-ui/utils/object"

import {SliderContextService} from "./slider-context.service"

@Directive()
export class CoreSliderRootDirective
  extends AbstractBaseListCollectionFormControlDirective<number>
  implements
    SignalifyInput<
      Omit<
        SliderApiProps,
        "form" | "ids" | "value" | "aria-label" | "aria-labelledby"
      >
    >,
    ControlValueAccessor,
    OnInit
{
  /**
   * The document's text/writing direction.
   */
  readonly dir = input<Direction | undefined>()

  /**
   * A root node to correctly resolve the Document in custom environments. i.e.,
   * Iframes, Electron.
   */
  readonly getRootNode = input<
    (() => ShadowRoot | Document | Node) | undefined
  >()

  /**
   * HTML {@link https://www.w3schools.com/html/html_id.asp id attribute}. If
   * omitted, a unique identifier will be generated for accessibility.)
   */
  readonly id = input<string>()

  /**
   * The aria-label of each slider thumb. Useful for providing an accessible name to
   * the slider
   */
  readonly ariaLabel = input<string[] | string | undefined>(undefined, {
    alias: "aria-label",
  })

  /**
   * The `id` of the elements that labels each slider thumb. Useful for providing an
   * accessible name to the slider
   */
  readonly ariaLabelledby = input<string[] | string | undefined>(undefined, {
    alias: "aria-labelledby",
  })

  /**
   * Function that returns a human readable value for the slider thumb
   */
  readonly getAriaValueText = input<(details: ValueTextDetails) => string>()

  /**
   * The maximum value of the slider
   * @default 100
   */
  readonly max = input<number | undefined>()

  /**
   * The minimum value of the slider
   * @default 0
   */
  readonly min = input<number | undefined>()

  /**
   * The minimum permitted steps between multiple thumbs.
   *
   * `minStepsBetweenThumbs` * `step` should reflect the gap between the thumbs.
   *
   * - `step: 1` and `minStepsBetweenThumbs: 10` => gap is `10`
   * - `step: 10` and `minStepsBetweenThumbs: 2` => gap is `20`
   *
   * @default 0
   */
  readonly minStepsBetweenThumbs = input<number | undefined>()

  /**
   * The orientation of the slider
   * @default "horizontal"
   */
  readonly orientation = input<"vertical" | "horizontal" | undefined>()

  /**
   * The origin of the slider range. The track is filled from the origin
   * to the thumb for single values.
   * - "start": Useful when the value represents an absolute value
   * - "center": Useful when the value represents an offset (relative)
   * - "end": Useful when the value represents an offset from the end
   *
   * @default "start"
   */
  readonly origin = input<"start" | "center" | "end" | undefined>()

  /**
   * The step value of the slider
   * @default 1
   */
  readonly step = input<number | undefined>()

  /**
   * The alignment of the slider thumb relative to the track
   * - `center`: the thumb will extend beyond the bounds of the slider track.
   * - `contain`: the thumb will be contained within the bounds of the track.
   *
   * @default "contain"
   */
  readonly thumbAlignment = input<"contain" | "center" | undefined>()

  /**
   * The slider thumbs dimensions
   */
  readonly thumbSize = input<{height: number; width: number} | undefined>()

  /**
   * Value change callback.
   */
  readonly valueChanged = output<ValueChangeDetails>()

  /**
   * Function invoked when the slider value change is done
   */
  readonly valueChangedEnd = output<ValueChangeDetails>()

  /**
   * Function invoked when the slider focus changes
   */
  readonly focusChanged = output<FocusChangeDetails>()

  protected readonly document = inject(DOCUMENT)

  protected readonly elementRef = inject(ElementRef)

  protected readonly sliderContextService = inject(SliderContextService)

  protected readonly isMounted = useIsMounted()

  protected readonly hostId = computed(() => useId(this, this.id()))

  protected readonly trackBindings = useTrackBindings(() =>
    this.sliderContextService.context().getRootBindings({id: this.hostId()}),
  )

  override ngOnInit() {
    super.ngOnInit()

    const machine = useMachine(
      sliderMachine,
      computed<Explicit<SliderApiProps>>(() => ({
        "aria-label": this.ariaLabel(),
        "aria-labelledby": this.ariaLabelledby(),
        defaultValue: this.defaultValue(),
        dir: this.dir(),
        disabled: this.isDisabled(),
        // angular handles this automatically with ngModel and Reactive Forms
        form: undefined,
        getAriaValueText: this.getAriaValueText(),
        getRootNode: this.getRootNode() ?? (() => this.document),
        ids: undefined,
        invalid: this.isInvalid(),
        max: this.max(),
        min: this.min(),
        minStepsBetweenThumbs: this.minStepsBetweenThumbs(),
        name: this.name(),
        onFocusChange: (details) => {
          if (this.isMounted()) {
            this.focusChanged.emit(details)
          }
          if (details.focusedIndex === -1) {
            // only trigger onTouched on blur.
            this.onTouched()
          }
        },
        onValueChange: (details) => {
          if (!this.control) {
            if (this.isMounted()) {
              this.valueChanged.emit(details)
            }
            this.value.set(details.value)
            return
          }
          // ngModel is bound to the root, but change events happen from internal
          // elements and are passed to the machine.  So we need to fire the
          // form's value change event to keep it in sync.
          this.onChange(details.value)
          // angular handles touched/dirty internally when ngModel is bound to an
          // <input> element, but we don't have that luxury here. We fire these
          // manually.
          if (!this.control?.touched) {
            this.control.markAsTouched?.()
          }
          if (!this.control?.dirty) {
            this.control.markAsDirty?.()
          }
        },
        onValueChangeEnd: (details) => {
          if (this.isMounted()) {
            this.valueChangedEnd.emit(details)
          }
        },
        orientation: this.orientation(),
        origin: this.origin(),
        readOnly: this.readOnly(),
        required: this.isRequired(),
        step: this.step(),
        thumbAlignment: this.thumbAlignment(),
        thumbSize: this.thumbSize(),
        value: this.value(),
      })),
      this.injector,
    )

    this.sliderContextService.init(
      computed(() => createSliderApi(machine, normalizeProps)),
    )

    this.trackBindings()
    this.trackThumbSize(machine)
  }

  /**
   * The machine measures the thumbs one frame after it starts. Template-driven
   * forms write the value asynchronously, so with `ngModel` the thumbs render
   * after that measurement and stay hidden under `thumbAlignment: "contain"`.
   * Tracking follows the thumbs as they render, so late or replaced thumbs are
   * still measured.
   */
  private trackThumbSize(machine: Machine<SliderSchema>) {
    if (
      machine.prop("thumbAlignment") !== "contain" ||
      machine.prop("thumbSize")
    ) {
      return
    }

    const hostEl: HTMLElement = this.elementRef.nativeElement
    let thumbEls: HTMLElement[] = []
    let cleanupRect: VoidFunction | undefined
    let cleanupChildren: VoidFunction | undefined

    const trackThumbs = () => {
      const nextThumbEls = Array.from(
        hostEl.querySelectorAll<HTMLElement>("[role=slider]"),
      )
      if (
        nextThumbEls.length === thumbEls.length &&
        nextThumbEls.every((el, index) => el === thumbEls[index])
      ) {
        return
      }
      thumbEls = nextThumbEls
      cleanupRect?.()
      cleanupRect = trackElementRect(thumbEls, {
        box: "border-box",
        measure: (el) => ({
          height: el.offsetHeight,
          left: el.offsetLeft,
          top: el.offsetTop,
          width: el.offsetWidth,
        }),
        onEntry: ({rects}) => {
          if (rects.length === 0) {
            return
          }
          const size = pick(rects[0], ["width", "height"])
          if (isEqual(machine.context.get("thumbSize"), size)) {
            return
          }
          machine.context.set("thumbSize", size)
        },
      })
    }

    afterNextRender(
      () => {
        trackThumbs()
        cleanupChildren = observeChildren(hostEl, {callback: trackThumbs})
      },
      {injector: this.injector},
    )

    this.onDestroy(() => {
      cleanupChildren?.()
      cleanupRect?.()
    })
  }
}
