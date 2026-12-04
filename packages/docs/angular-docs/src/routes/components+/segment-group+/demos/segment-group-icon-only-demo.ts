import {Component} from "@angular/core"
import {LucideChartArea, LucideMap, LucideTable} from "@lucide/angular"

import {provideIcons} from "@qualcomm-ui/angular-core/lucide"
import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@Component({
  imports: [SegmentGroupModule],
  providers: [provideIcons({LucideChartArea, LucideMap, LucideTable})],
  selector: "segment-group-icon-only-demo",
  template: `
    <!-- preview -->
    <fieldset aria-label="View" defaultValue="chart" q-segment-group>
      <label
        aria-label="Chart view"
        icon="ChartArea"
        q-segment-group-item
        value="chart"
      ></label>
      <label
        aria-label="Table view"
        icon="Table"
        q-segment-group-item
        value="table"
      ></label>
      <label
        aria-label="Map view"
        icon="Map"
        q-segment-group-item
        value="map"
      ></label>
    </fieldset>
    <!-- preview -->
  `,
})
export class SegmentGroupIconOnlyDemo {}
