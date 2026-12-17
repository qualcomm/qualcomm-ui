import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"
import {SegmentedControlModule} from "@qualcomm-ui/angular/segmented-control"

@Component({
  imports: [SegmentedControlModule, SegmentGroupModule],
  selector: "app-formatting",
  template: `
    <fieldset q-segmented-control multiple>
      <label q-segmented-control-item text="Bold" value="bold"></label>
    </fieldset>
    <fieldset q-segment-group>
      <label q-segment-group-item value="left">Left</label>
    </fieldset>
  `,
})
export class Formatting {}

@Component({
  imports: [SegmentedControlModule],
  selector: "app-toggles",
  template: `
    <fieldset q-segmented-control multiple>
      <label q-segmented-control-item text="Bold" value="bold"></label>
    </fieldset>
  `,
})
export class Toggles {}
