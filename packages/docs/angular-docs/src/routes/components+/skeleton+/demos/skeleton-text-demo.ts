import {Component} from "@angular/core"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"

@Component({
  imports: [SkeletonModule],
  selector: "skeleton-text",
  template: `
    <div class="w-80">
      <!-- preview -->
      <div lines="4" q-skeleton-text></div>
      <!-- preview -->
    </div>
  `,
})
export class SkeletonTextDemo {}
