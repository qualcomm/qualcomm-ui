import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"
import type {QdsSegmentGroupShape} from "@qualcomm-ui/qds-core/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "segment-group-shape-demo",
  template: `
    <div class="flex w-full flex-col items-center gap-4">
      <!-- preview -->
      @for (shape of shapes; track shape) {
        <fieldset
          defaultValue="chart"
          q-segment-group
          [attr.aria-label]="'View (' + shape + ')'"
          [shape]="shape"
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
export class SegmentGroupShapeDemo {
  protected shapes: QdsSegmentGroupShape[] = ["square", "rounded"]
}
