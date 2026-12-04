import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"
import type {QdsSegmentGroupSize} from "@qualcomm-ui/qds-core/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "segment-group-density-demo",
  template: `
    <div class="flex w-full flex-col items-center gap-4">
      <!-- preview -->
      @for (size of sizes; track size) {
        <fieldset
          defaultValue="chart"
          density="compact"
          q-segment-group
          [attr.aria-label]="'View (' + size + ')'"
          [size]="size"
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
export class SegmentGroupDensityDemo {
  protected sizes: QdsSegmentGroupSize[] = ["sm", "md"]
}
