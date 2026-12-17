import {Component} from "@angular/core"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"

@Component({
  imports: [SkeletonModule],
  selector: "skeleton-showcase",
  template: `
    <div class="w-80">
      <!-- preview -->
      <div class="flex items-center gap-3">
        <div class="w-12" q-skeleton-circle></div>
        <div class="h-12" q-skeleton-block></div>
      </div>
      <!-- preview -->
    </div>
  `,
})
export class SkeletonShowcaseDemo {}
