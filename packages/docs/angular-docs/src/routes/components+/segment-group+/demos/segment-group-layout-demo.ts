import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"
import type {QdsSegmentGroupLayout} from "@qualcomm-ui/qds-core/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "segment-group-layout-demo",
  template: `
    <div class="flex w-full flex-col gap-4">
      <!-- preview -->
      @for (layout of layouts; track layout) {
        <fieldset
          defaultValue="chart"
          q-segment-group
          [attr.aria-label]="'View (' + layout + ')'"
          [layout]="layout"
        >
          <label q-segment-group-item value="chart">Chart</label>
          <label q-segment-group-item value="table">Table</label>
          <label q-segment-group-item value="map">Map</label>
        </fieldset>
      }
      <!-- preview -->
    </div>
  `,
})
export class SegmentGroupLayoutDemo {
  protected layouts: QdsSegmentGroupLayout[] = ["hug", "fill"]
}
