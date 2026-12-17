import {Component, signal} from "@angular/core"
import {FormsModule} from "@angular/forms"
import {LucideUser} from "@lucide/angular"

import {provideIcons} from "@qualcomm-ui/angular-core/lucide"
import {AvatarModule} from "@qualcomm-ui/angular/avatar"
import {CardModule} from "@qualcomm-ui/angular/card"
import {IconDirective} from "@qualcomm-ui/angular/icon"
import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"
import {SwitchModule} from "@qualcomm-ui/angular/switch"

@Component({
  imports: [
    AvatarModule,
    CardModule,
    FormsModule,
    IconDirective,
    SkeletonModule,
    SwitchModule,
  ],
  providers: [provideIcons({LucideUser})],
  selector: "skeleton-overlay-provider",
  template: `
    <div class="flex w-80 flex-col gap-6">
      <label label="Loading" q-switch [(ngModel)]="loading"></label>

      <!-- preview -->
      <div
        class="w-72"
        q-card
        q-skeleton-overlay-provider
        variant="outline"
        [attr.aria-busy]="loading()"
        [loading]="loading()"
      >
        <div q-card-media>
          <div class="rounded-full" q-skeleton-overlay>
            <div q-card-avatar>
              <div q-avatar-content>
                <svg aria-label="User" qIcon="User"></svg>
              </div>
            </div>
          </div>
        </div>
        <div q-card-content>
          <div q-card-heading>
            <div q-skeleton-overlay variant="text">
              <div q-card-heading-text>Card Title</div>
            </div>
            <div q-skeleton-overlay variant="text">
              <div q-card-subheading-text>Subheading</div>
            </div>
          </div>
          <div q-skeleton-overlay variant="text">
            <div q-card-subheading-text>Paragraph Subheading</div>
          </div>
          <div q-skeleton-overlay variant="text">
            <p q-card-paragraph-text>
              This is a small card with media, header, body text, and a footer
              with actions.
            </p>
          </div>
        </div>
        <div q-card-footer>
          <div q-skeleton-overlay>
            <button q-card-button variant="secondary">Cancel</button>
          </div>
          <div q-skeleton-overlay>
            <button q-card-button variant="primary">Confirm</button>
          </div>
        </div>
      </div>
      <!-- preview -->
    </div>
  `,
})
export class SkeletonOverlayProviderDemo {
  readonly loading = signal<boolean>(true)
}
