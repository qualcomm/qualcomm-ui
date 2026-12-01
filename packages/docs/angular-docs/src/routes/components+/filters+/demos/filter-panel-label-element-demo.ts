import {Component} from "@angular/core"

import {FilterPanelModule} from "@qualcomm-ui/angular/filter-panel"
import {FiltersModule} from "@qualcomm-ui/angular/filters"
import {defineFilters, listFilter} from "@qualcomm-ui/core/filters"
import {ListCollection} from "@qualcomm-ui/utils/collection"

const filters = defineFilters({
  status: listFilter({
    collection: new ListCollection({items: ["Failed", "Passed", "Queued"]}),
    label: "Status",
  }),
})

@Component({
  imports: [FilterPanelModule, FiltersModule],
  selector: "filter-panel-label-element-demo",
  template: `
    <!-- preview -->
    <div class="w-72" q-filter-panel-root [filters]="filters">
      <div q-filter-panel-filter [filter]="filters.status">
        <span *filterContext="let filter" q-filter-panel-filter-label>
          {{ filter.label }}
          <span class="font-body-xs text-neutral-secondary">(last run)</span>
        </span>
        <q-checkbox-group-filter />
      </div>
    </div>
    <!-- preview -->
  `,
})
export class FilterPanelLabelElementDemo {
  readonly filters = filters
}
