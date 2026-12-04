import {Component} from "@angular/core"
import {LucideChartArea, LucideMap, LucideTable} from "@lucide/angular"

import {provideIcons} from "@qualcomm-ui/angular-core/lucide"
import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@Component({
  imports: [SegmentGroupModule],
  providers: [provideIcons({LucideChartArea, LucideMap, LucideTable})],
  selector: "segment-group-icon-demo",
  template: `
    <!-- preview -->
    <fieldset aria-label="View" defaultValue="chart" q-segment-group>
      <label icon="ChartArea" q-segment-group-item value="chart">Chart</label>
      <label icon="Table" q-segment-group-item value="table">Table</label>
      <label icon="Map" q-segment-group-item value="map">Map</label>
    </fieldset>
    <!-- preview -->
  `,
})
export class SegmentGroupIconDemo {}
