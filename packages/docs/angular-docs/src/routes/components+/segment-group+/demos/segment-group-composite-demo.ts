import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "segment-group-composite-demo",
  template: `
    <!-- preview -->
    <fieldset aria-label="View" defaultValue="chart" q-segment-group>
      <label q-segment-group-item-root value="chart">
        <span q-segment-group-item-text>Chart</span>
        <input q-segment-group-hidden-input />
      </label>
      <label q-segment-group-item-root value="table">
        <span q-segment-group-item-text>Table</span>
        <input q-segment-group-hidden-input />
      </label>
      <label q-segment-group-item-root value="map">
        <span q-segment-group-item-text>Map</span>
        <input q-segment-group-hidden-input />
      </label>
    </fieldset>
    <!-- preview -->
  `,
})
export class SegmentGroupCompositeDemo {}
