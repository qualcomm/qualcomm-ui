import {Component, signal} from "@angular/core"
import {FormsModule} from "@angular/forms"

import {AvatarModule} from "@qualcomm-ui/angular/avatar"
import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"
import {SwitchModule} from "@qualcomm-ui/angular/switch"

@Component({
  imports: [AvatarModule, FormsModule, SkeletonModule, SwitchModule],
  selector: "skeleton-loading",
  template: `
    <div class="flex w-80 flex-col gap-6">
      <label label="Loading" q-switch [(ngModel)]="loading"></label>

      <!-- preview -->
      <div class="flex items-center gap-4" [attr.aria-busy]="loading()">
        @if (loading()) {
          <div class="w-12" q-skeleton-circle></div>
          <div class="font-body-md-bold" lines="2" q-skeleton-text></div>
        } @else {
          <div q-avatar>
            <img alt="John Doe" q-avatar-image src="/images/avatar-man.png" />
            <div q-avatar-content>J</div>
          </div>
          <div class="flex flex-col">
            <span class="text-neutral-primary font-body-md-bold">John Doe</span>
            <span class="text-neutral-secondary font-body-sm">
              Software Engineer
            </span>
          </div>
        }
      </div>
      <!-- preview -->
    </div>
  `,
})
export class SkeletonLoadingDemo {
  readonly loading = signal<boolean>(true)
}
