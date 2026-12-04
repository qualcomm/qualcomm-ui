import {Component} from "@angular/core"

import {SegmentedControlModule} from "@qualcomm-ui/angular/segmented-control"
import type {QdsSegmentedControlSize} from "@qualcomm-ui/qds-core/segmented-control"

@Component({
  imports: [SegmentedControlModule],
  selector: "app-views",
  template: `
    <fieldset q-segmented-control [defaultValue]="['grid']" [size]="size">
      <label q-segmented-control-item text="Grid" value="grid"></label>
      <label q-segmented-control-item text="List" value="list"></label>
    </fieldset>
  `,
})
export class Views {
  size: QdsSegmentedControlSize = "sm"
}
