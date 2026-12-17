import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"
import type {QdsSegmentGroupSize} from "@qualcomm-ui/qds-core/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "app-views",
  template: `
    <fieldset q-segment-group defaultValue="grid" [size]="size">
      <label q-segment-group-item value="grid">Grid</label>
      <label q-segment-group-item value="list">List</label>
    </fieldset>
  `,
})
export class Views {
  size: QdsSegmentGroupSize = "sm"
}
