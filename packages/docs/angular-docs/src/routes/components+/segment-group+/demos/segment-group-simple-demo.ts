import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "segment-group-simple-demo",
  template: `
    <!-- preview -->
    <fieldset aria-label="View" defaultValue="chart" q-segment-group>
      <label q-segment-group-item value="chart">Chart</label>
      <label q-segment-group-item value="table">Table</label>
      <label q-segment-group-item value="map">Map</label>
    </fieldset>
    <!-- preview -->
  `,
})
export class SegmentGroupSimpleDemo {}
