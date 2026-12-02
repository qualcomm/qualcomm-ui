import {JsonPipe} from "@angular/common"
import {Component, signal} from "@angular/core"

import {FilterPanelModule} from "@qualcomm-ui/angular/filter-panel"
import {FiltersModule} from "@qualcomm-ui/angular/filters"
import {
  defineFilters,
  type FilterValues,
  listFilter,
} from "@qualcomm-ui/core/filters"
import {ListCollection} from "@qualcomm-ui/utils/collection"

const owners = [
  {label: "Anna Robinson", value: "u1"},
  {label: "Ben Ortiz", value: "u2"},
  {label: "Chloe Nguyen", value: "u3"},
  {label: "Dev Patel", value: "u4"},
]

const filters = defineFilters({
  owner: listFilter({
    collection: new ListCollection({items: owners}),
    label: "Owner",
  }),
  status: listFilter({
    collection: new ListCollection({items: ["Failed", "Passed", "Queued"]}),
    label: "Status",
  }),
})

@Component({
  imports: [FilterPanelModule, FiltersModule, JsonPipe],
  selector: "filter-panel-controlled-state-demo",
  template: `
    <div class="flex w-full max-w-3xl flex-wrap items-start gap-6">
      <!-- preview -->
      <div
        class="w-72"
        q-filter-panel-root
        [filters]="filters"
        [value]="value()"
        (valueChanged)="value.set($event)"
      >
        <div q-filter-panel-filter [filter]="filters.status">
          <q-checkbox-group-filter />
        </div>
        <div q-filter-panel-filter [filter]="filters.owner">
          <q-combobox-filter placeholder="Search owners" />
        </div>
      </div>
      <!-- preview -->
      <pre class="font-code-sm min-w-60 flex-1">{{ value() | json }}</pre>
    </div>
  `,
})
export class FilterPanelControlledStateDemo {
  readonly filters = filters
  readonly value = signal<FilterValues<typeof filters>>({
    status: ["Failed"],
  })
}
