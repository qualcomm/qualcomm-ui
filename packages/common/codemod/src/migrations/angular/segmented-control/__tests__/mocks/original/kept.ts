import {Component} from "@angular/core"

import {SegmentedControlModule} from "@qualcomm-ui/angular/segmented-control"

@Component({
  imports: [SegmentedControlModule],
  selector: "app-formatting",
  template: `
    <fieldset q-segmented-control multiple>
      <label q-segmented-control-item text="Bold" value="bold"></label>
    </fieldset>
    <fieldset q-segmented-control>
      <label q-segmented-control-item text="Left" value="left"></label>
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
