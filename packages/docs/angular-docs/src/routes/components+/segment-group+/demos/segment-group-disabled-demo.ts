import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "segment-group-disabled-demo",
  template: `
    <div class="flex w-full flex-col items-center gap-4">
      <!-- preview -->
      <fieldset
        aria-label="View (disabled group)"
        defaultValue="chart"
        disabled
        q-segment-group
      >
        <label q-segment-group-item value="chart">Chart</label>
        <label q-segment-group-item value="table">Table</label>
        <label q-segment-group-item value="map">Map</label>
      </fieldset>
      <fieldset
        aria-label="View (disabled item)"
        defaultValue="chart"
        q-segment-group
      >
        <label q-segment-group-item value="chart">Chart</label>
        <label q-segment-group-item value="table">Table</label>
        <label disabled q-segment-group-item value="map">Map</label>
      </fieldset>
      <!-- preview -->
    </div>
  `,
})
export class SegmentGroupDisabledDemo {}
