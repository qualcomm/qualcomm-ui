import {Component} from "@angular/core"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"

@Component({
  imports: [SkeletonModule],
  selector: "skeleton-sizing",
  template: `
    <div class="flex w-80 flex-col gap-4">
      <!-- preview -->
      <div class="h-16 rounded-md" q-skeleton-block></div>
      <div class="flex items-center gap-3">
        <div class="w-8" q-skeleton-circle></div>
        <div class="h-8 w-48" q-skeleton-block></div>
      </div>
      <!-- preview -->
    </div>
  `,
})
export class SkeletonSizingDemo {}
