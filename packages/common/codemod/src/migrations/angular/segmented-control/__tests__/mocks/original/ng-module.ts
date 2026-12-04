import {NgModule} from "@angular/core"

import {SegmentedControlModule} from "@qualcomm-ui/angular/segmented-control"

@NgModule({
  exports: [SegmentedControlModule],
  imports: [SegmentedControlModule],
})
export class SharedModule {}
