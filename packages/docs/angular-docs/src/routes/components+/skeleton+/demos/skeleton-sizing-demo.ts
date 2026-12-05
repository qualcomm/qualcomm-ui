import {Component} from "@angular/core"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"

@Component({
  imports: [SkeletonModule],
  selector: "skeleton-sizing",
  template: `
    <div class="flex w-80 flex-col gap-4">
      <!-- preview -->
      <div class="h-40 rounded-lg" q-skeleton-box></div>
      <div class="flex items-center gap-3">
        <div class="w-6" q-skeleton-circle></div>
        <div class="h-3 w-32" q-skeleton-box></div>
      </div>
      <!-- preview -->
    </div>
  `,
})
export class SkeletonSizingDemo {}
