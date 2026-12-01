import {JsonPipe} from "@angular/common"
import {Component, signal} from "@angular/core"

import {FilterPanelModule} from "@qualcomm-ui/angular/filter-panel"
import {FiltersModule} from "@qualcomm-ui/angular/filters"
import {
  dateFilter,
  defineFilters,
  type FilterValues,
} from "@qualcomm-ui/core/filters"

const filters = defineFilters({
  submitted: dateFilter({
    label: "Submitted",
    presets: [
      {label: "Last 7 days", value: "last7Days"},
      {label: "This month", value: "thisMonth"},
      {
        label: "Since release",
        range: () => ["2026-09-01", null],
        value: "sinceRelease",
      },
    ],
  }),
})

@Component({
  imports: [FilterPanelModule, FiltersModule, JsonPipe],
  selector: "date-filter-demo",
  template: `
    <div class="flex w-full max-w-3xl flex-wrap items-start gap-6">
      <!-- preview -->
      <div
        class="w-72"
        q-filter-panel-root
        [filters]="filters"
        (valueChanged)="value.set($event)"
      >
        <div q-filter-panel-filter [filter]="filters.submitted">
          <q-date-filter />
        </div>
      </div>
      <!-- preview -->
      <pre class="font-code-sm min-w-60 flex-1">{{ value() | json }}</pre>
    </div>
  `,
})
export class DateFilterDemo {
  readonly filters = filters
  readonly value = signal<FilterValues<typeof filters>>({})
}
