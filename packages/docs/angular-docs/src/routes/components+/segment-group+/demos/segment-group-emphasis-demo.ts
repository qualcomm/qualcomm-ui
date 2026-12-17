import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"
import type {QdsSegmentGroupEmphasis} from "@qualcomm-ui/qds-core/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "segment-group-emphasis-demo",
  template: `
    <div class="flex w-full flex-col items-center gap-4">
      <!-- preview -->
      @for (emphasis of emphases; track emphasis) {
        <fieldset
          defaultValue="chart"
          q-segment-group
          [attr.aria-label]="'View (' + emphasis + ')'"
          [emphasis]="emphasis"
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
export class SegmentGroupEmphasisDemo {
  protected emphases: QdsSegmentGroupEmphasis[] = [
    "brand",
    "neutral",
    "inverse",
    "high-contrast",
  ]
}
