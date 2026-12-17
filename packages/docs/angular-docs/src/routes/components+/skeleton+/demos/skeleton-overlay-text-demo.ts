import {Component, signal} from "@angular/core"
import {FormsModule} from "@angular/forms"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"
import {SwitchModule} from "@qualcomm-ui/angular/switch"

@Component({
  imports: [FormsModule, SkeletonModule, SwitchModule],
  selector: "skeleton-overlay-text",
  template: `
    <div class="flex w-80 flex-col gap-6">
      <label label="Loading" q-switch [(ngModel)]="loading"></label>

      <!-- preview -->
      <div
        class="flex flex-col gap-2"
        q-skeleton-overlay-provider
        [attr.aria-busy]="loading()"
        [loading]="loading()"
      >
        <div class="flex flex-col">
          <div q-skeleton-overlay variant="text">
            <span class="text-neutral-primary font-body-md-bold">John Doe</span>
          </div>
          <div q-skeleton-overlay variant="text">
            <span class="text-neutral-secondary font-body-sm">
              Software Engineer
            </span>
          </div>
        </div>
        <div q-skeleton-overlay variant="text">
          <p class="text-neutral-primary font-body-sm">
            Shipped the new onboarding flow today. Thanks to everyone who
            reviewed the designs and tested the early builds.
          </p>
        </div>
      </div>
      <!-- preview -->
    </div>
  `,
})
export class SkeletonOverlayTextDemo {
  readonly loading = signal<boolean>(true)
}
