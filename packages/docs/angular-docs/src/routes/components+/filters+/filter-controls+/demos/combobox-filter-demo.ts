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

const filters = defineFilters({
  owner: listFilter({
    collection: new ListCollection({
      items: [
        {label: "Anna Robinson", value: "u1"},
        {label: "Ben Ortiz", value: "u2"},
        {label: "Chloe Nguyen", value: "u3"},
        {label: "Dev Patel", value: "u4"},
        {label: "Elena Rossi", value: "u5"},
        {label: "Farah Haddad", value: "u6"},
      ],
    }),
    label: "Owner",
  }),
})

@Component({
  imports: [FilterPanelModule, FiltersModule, JsonPipe],
  selector: "combobox-filter-demo",
  template: `
    <div class="flex w-full max-w-3xl flex-wrap items-start gap-6">
      <!-- preview -->
      <div
        class="w-72"
        q-filter-panel-root
        [filters]="filters"
        (valueChanged)="value.set($event)"
      >
        <div q-filter-panel-filter [filter]="filters.owner">
          <q-combobox-filter placeholder="Search owners" />
        </div>
      </div>
      <!-- preview -->
      <pre class="font-code-sm min-w-60 flex-1">{{ value() | json }}</pre>
    </div>
  `,
})
export class ComboboxFilterDemo {
  readonly filters = filters
  readonly value = signal<FilterValues<typeof filters>>({})
}
