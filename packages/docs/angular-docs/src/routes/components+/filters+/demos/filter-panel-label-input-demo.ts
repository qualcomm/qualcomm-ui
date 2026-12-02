import {Component} from "@angular/core"

import {FilterPanelModule} from "@qualcomm-ui/angular/filter-panel"
import {FiltersModule} from "@qualcomm-ui/angular/filters"
import {defineFilters, listFilter} from "@qualcomm-ui/core/filters"
import {ListCollection} from "@qualcomm-ui/utils/collection"

const filters = defineFilters({
  architecture: listFilter({
    collection: new ListCollection({items: ["arm64", "x86-64"]}),
    label: "Architecture",
  }),
})

@Component({
  imports: [FilterPanelModule, FiltersModule],
  selector: "filter-panel-label-input-demo",
  template: `
    <!-- preview -->
    <div class="w-72" q-filter-panel-root [filters]="filters">
      <div
        label="CPU architecture"
        q-filter-panel-filter
        [filter]="filters.architecture"
      >
        <q-radio-group-filter />
      </div>
    </div>
    <!-- preview -->
  `,
})
export class FilterPanelLabelInputDemo {
  readonly filters = filters
}
