import {Component} from "@angular/core"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"

@Component({
  imports: [SkeletonModule],
  selector: "skeleton-text",
  template: `
    <div class="flex w-80 flex-col gap-6">
      <!-- preview -->
      <div class="font-body-lg" lines="4" q-skeleton-text></div>
      <div
        lines="2"
        q-skeleton-text
        style="font-size: 32px; line-height: 1.5"
      ></div>
      <!-- preview -->
    </div>
  `,
})
export class SkeletonTextDemo {}
