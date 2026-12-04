import {Component, signal} from "@angular/core"
import {FormsModule} from "@angular/forms"

import {ButtonModule} from "@qualcomm-ui/angular/button"
import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@Component({
  imports: [SegmentGroupModule, ButtonModule, FormsModule],
  selector: "segment-group-controlled-demo",
  template: `
    <div class="flex flex-col items-center gap-4">
      <!-- preview -->
      <fieldset
        aria-label="Environment"
        q-segment-group
        [(ngModel)]="value"
        (valueChanged)="onValueChanged($event)"
      >
        <label q-segment-group-item value="prod">Production</label>
        <label q-segment-group-item value="staging">Staging</label>
        <label q-segment-group-item value="dev">Development</label>
        <label q-segment-group-item value="qa">QA</label>
      </fieldset>
      <div class="flex items-center gap-4">
        <span class="font-body-sm text-neutral-primary">
          Selected: {{ value() ?? "None" }}
        </span>
        <button q-button size="sm" variant="outline" (click)="value.set(null)">
          Clear
        </button>
      </div>
      <!-- preview -->
    </div>
  `,
})
export class SegmentGroupControlledDemo {
  readonly value = signal<string | null>("staging")

  onValueChanged(nextValue: string | null) {
    console.log("Selected value:", nextValue ?? "<none>")
  }
}
