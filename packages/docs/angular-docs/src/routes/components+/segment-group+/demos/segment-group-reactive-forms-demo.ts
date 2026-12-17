import {Component, inject} from "@angular/core"
import {FormBuilder, ReactiveFormsModule} from "@angular/forms"

import {ButtonModule} from "@qualcomm-ui/angular/button"
import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@Component({
  imports: [SegmentGroupModule, ReactiveFormsModule, ButtonModule],
  selector: "segment-group-reactive-forms-demo",
  template: `
    <form
      class="flex flex-col items-center gap-4"
      [formGroup]="form"
      (ngSubmit)="onSubmit()"
    >
      <!-- preview -->
      <fieldset
        aria-label="Environment"
        formControlName="environment"
        q-segment-group
      >
        <label q-segment-group-item value="prod">Production</label>
        <label q-segment-group-item value="staging">Staging</label>
        <label q-segment-group-item value="dev">Development</label>
        <label q-segment-group-item value="qa">QA</label>
      </fieldset>
      <!-- preview -->

      <div class="flex items-center gap-4">
        <button
          q-button
          size="sm"
          type="button"
          variant="outline"
          (click)="form.reset()"
        >
          Reset
        </button>
        <button
          emphasis="primary"
          q-button
          size="sm"
          type="submit"
          variant="fill"
        >
          Submit
        </button>
      </div>
    </form>
  `,
})
export class SegmentGroupReactiveFormsDemo {
  private readonly fb = inject(FormBuilder)

  readonly form = this.fb.nonNullable.group({
    environment: "staging",
  })

  onSubmit() {
    console.log("Form submitted:", this.form.getRawValue())
  }
}
