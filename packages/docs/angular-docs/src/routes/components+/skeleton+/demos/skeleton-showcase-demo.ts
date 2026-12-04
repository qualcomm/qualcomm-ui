import {Component} from "@angular/core"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"

@Component({
  imports: [SkeletonModule],
  selector: "skeleton-showcase",
  template: `
    <div class="w-80">
      <!-- preview -->
      <div class="flex items-center gap-4">
        <div q-skeleton-circle></div>
        <div lines="2" q-skeleton-text></div>
      </div>
      <!-- preview -->
    </div>
  `,
})
export class SkeletonShowcaseDemo {}
