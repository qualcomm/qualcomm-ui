import {Component} from "@angular/core"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"

@Component({
  imports: [SkeletonModule],
  selector: "skeleton-row",
  template: `
    <div class="w-full max-w-2xl">
      <!-- preview -->
      @for (row of rows; track row) {
        <div columns="4" q-skeleton-row></div>
      }
      <!-- preview -->
    </div>
  `,
})
export class SkeletonRowDemo {
  readonly rows = Array.from({length: 5}, (_, index) => index)
}
