import {Component} from "@angular/core"

import {SkeletonLoadingDemo} from "@qualcomm-ui/angular-docs/components+/skeleton+/demos/skeleton-loading-demo"
import {SkeletonOverlayDemo} from "@qualcomm-ui/angular-docs/components+/skeleton+/demos/skeleton-overlay-demo"
import {SkeletonShowcaseDemo} from "@qualcomm-ui/angular-docs/components+/skeleton+/demos/skeleton-showcase-demo"
import {SkeletonSizingDemo} from "@qualcomm-ui/angular-docs/components+/skeleton+/demos/skeleton-sizing-demo"
import {SkeletonTextDemo} from "@qualcomm-ui/angular-docs/components+/skeleton+/demos/skeleton-text-demo"

@Component({
  imports: [
    SkeletonLoadingDemo,
    SkeletonOverlayDemo,
    SkeletonShowcaseDemo,
    SkeletonSizingDemo,
    SkeletonTextDemo,
  ],
  selector: "app-skeleton",
  template: `
    <div class="container">
      <div class="section">
        <h2 class="section-title">Loading</h2>
        <div class="demo-container">
          <skeleton-loading />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Overlay</h2>
        <div class="demo-container">
          <skeleton-overlay />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Showcase</h2>
        <div class="demo-container">
          <skeleton-showcase />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Sizing</h2>
        <div class="demo-container">
          <skeleton-sizing />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Text</h2>
        <div class="demo-container">
          <skeleton-text />
        </div>
      </div>
    </div>
  `,
})
export class SkeletonPage {}
