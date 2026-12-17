import {Component} from "@angular/core"

import {SegmentGroupCompositeDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-composite-demo"
import {SegmentGroupControlledDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-controlled-demo"
import {SegmentGroupDensityDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-density-demo"
import {SegmentGroupDisabledDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-disabled-demo"
import {SegmentGroupEmphasisDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-emphasis-demo"
import {SegmentGroupIconDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-icon-demo"
import {SegmentGroupIconOnlyDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-icon-only-demo"
import {SegmentGroupLayoutDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-layout-demo"
import {SegmentGroupOrientationDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-orientation-demo"
import {SegmentGroupReactiveFormsDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-reactive-forms-demo"
import {SegmentGroupReadOnlyDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-read-only-demo"
import {SegmentGroupShapeDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-shape-demo"
import {SegmentGroupSimpleDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-simple-demo"
import {SegmentGroupSizeDemo} from "@qualcomm-ui/angular-docs/components+/segment-group+/demos/segment-group-size-demo"

@Component({
  imports: [
    SegmentGroupCompositeDemo,
    SegmentGroupControlledDemo,
    SegmentGroupDensityDemo,
    SegmentGroupDisabledDemo,
    SegmentGroupEmphasisDemo,
    SegmentGroupIconDemo,
    SegmentGroupIconOnlyDemo,
    SegmentGroupLayoutDemo,
    SegmentGroupOrientationDemo,
    SegmentGroupReactiveFormsDemo,
    SegmentGroupReadOnlyDemo,
    SegmentGroupShapeDemo,
    SegmentGroupSimpleDemo,
    SegmentGroupSizeDemo,
  ],
  selector: "app-segment-group",
  template: `
    <div class="container">
      <div class="section">
        <h2 class="section-title">Composite</h2>
        <div class="demo-container">
          <segment-group-composite-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Controlled</h2>
        <div class="demo-container">
          <segment-group-controlled-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Density</h2>
        <div class="demo-container">
          <segment-group-density-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Disabled</h2>
        <div class="demo-container">
          <segment-group-disabled-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Emphasis</h2>
        <div class="demo-container">
          <segment-group-emphasis-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Icon</h2>
        <div class="demo-container">
          <segment-group-icon-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Icon Only</h2>
        <div class="demo-container">
          <segment-group-icon-only-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Layout</h2>
        <div class="demo-container">
          <segment-group-layout-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Orientation</h2>
        <div class="demo-container">
          <segment-group-orientation-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Reactive Forms</h2>
        <div class="demo-container">
          <segment-group-reactive-forms-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Read Only</h2>
        <div class="demo-container">
          <segment-group-read-only-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Shape</h2>
        <div class="demo-container">
          <segment-group-shape-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Simple</h2>
        <div class="demo-container">
          <segment-group-simple-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Size</h2>
        <div class="demo-container">
          <segment-group-size-demo />
        </div>
      </div>
    </div>
  `,
})
export class SegmentGroupPage {}
