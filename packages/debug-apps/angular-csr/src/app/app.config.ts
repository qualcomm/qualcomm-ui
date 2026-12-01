import {
  type ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from "@angular/core"
import {provideRouter} from "@angular/router"
import {
  provideQueryClient,
  QueryClient,
} from "@tanstack/angular-query-experimental"

import {provideQdsTheme} from "@qualcomm-ui/angular/theme"

import {routes} from "./app.routes"

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideQueryClient(new QueryClient()),
    provideQdsTheme(),
  ],
}
