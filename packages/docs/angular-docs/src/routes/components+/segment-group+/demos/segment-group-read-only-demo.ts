import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "segment-group-read-only-demo",
  template: `
    <!-- preview -->
    <fieldset aria-label="View" defaultValue="table" q-segment-group readOnly>
      <label q-segment-group-item value="chart">Chart</label>
      <label q-segment-group-item value="table">Table</label>
      <label q-segment-group-item value="map">Map</label>
    </fieldset>
    <!-- preview -->
  `,
})
export class SegmentGroupReadOnlyDemo {}
