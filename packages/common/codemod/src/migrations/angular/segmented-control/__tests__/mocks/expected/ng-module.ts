import {NgModule} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@NgModule({
  exports: [SegmentGroupModule],
  imports: [SegmentGroupModule],
})
export class SharedModule {}
