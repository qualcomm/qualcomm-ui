import {Component} from "@angular/core"

import {FacetIndexOverviewDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/facet-index-overview-demo"
import {FilterPanelBasicDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-basic-demo"
import {FilterPanelControlledStateDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-controlled-state-demo"
import {FilterPanelCustomFiltersDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-custom-filters-demo"
import {FilterPanelDefiningFiltersDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-defining-filters-demo"
import {FilterPanelDrawerDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-drawer-demo"
import {FilterPanelDynamicFilterCountsDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-dynamic-filter-counts-demo"
import {FilterPanelFilterCountsDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-filter-counts-demo"
import {FilterPanelHoistedStateDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-hoisted-state-demo"
import {FilterPanelLabelElementDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-label-element-demo"
import {FilterPanelLabelInputDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-label-input-demo"
import {FilterPanelLoadingOptionsDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-loading-options-demo"
import {FilterPanelManualApplyDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-manual-apply-demo"
import {FilterPanelManualControlledStateDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-manual-controlled-state-demo"
import {FilterPanelRestoringSelectionDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-restoring-selection-demo"
import {FilterPanelUsingValueDemo} from "@qualcomm-ui/angular-docs/components+/filters+/demos/filter-panel-using-value-demo"

@Component({
  imports: [
    FacetIndexOverviewDemo,
    FilterPanelBasicDemo,
    FilterPanelControlledStateDemo,
    FilterPanelCustomFiltersDemo,
    FilterPanelDefiningFiltersDemo,
    FilterPanelDrawerDemo,
    FilterPanelDynamicFilterCountsDemo,
    FilterPanelFilterCountsDemo,
    FilterPanelHoistedStateDemo,
    FilterPanelLabelElementDemo,
    FilterPanelLabelInputDemo,
    FilterPanelLoadingOptionsDemo,
    FilterPanelManualApplyDemo,
    FilterPanelManualControlledStateDemo,
    FilterPanelRestoringSelectionDemo,
    FilterPanelUsingValueDemo,
  ],
  selector: "app-filter-panel",
  template: `
    <div class="container">
      <div class="section">
        <h2 class="section-title">Basic</h2>
        <div class="demo-container">
          <filter-panel-basic-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Controlled State</h2>
        <div class="demo-container">
          <filter-panel-controlled-state-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Custom Filters</h2>
        <div class="demo-container">
          <filter-panel-custom-filters-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Defining Filters</h2>
        <div class="demo-container">
          <filter-panel-defining-filters-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Drawer</h2>
        <div class="demo-container">
          <filter-panel-drawer-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Dynamic Filter Counts</h2>
        <div class="demo-container">
          <filter-panel-dynamic-filter-counts-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Facet Index Overview</h2>
        <div class="demo-container">
          <facet-index-overview-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Filter Counts</h2>
        <div class="demo-container">
          <filter-panel-filter-counts-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Hoisted State</h2>
        <div class="demo-container">
          <filter-panel-hoisted-state-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Label Element</h2>
        <div class="demo-container">
          <filter-panel-label-element-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Label Input</h2>
        <div class="demo-container">
          <filter-panel-label-input-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Loading Options</h2>
        <div class="demo-container">
          <filter-panel-loading-options-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Manual Apply</h2>
        <div class="demo-container">
          <filter-panel-manual-apply-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Manual Controlled State</h2>
        <div class="demo-container">
          <filter-panel-manual-controlled-state-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Restoring Selection</h2>
        <div class="demo-container">
          <filter-panel-restoring-selection-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Using Value</h2>
        <div class="demo-container">
          <filter-panel-using-value-demo />
        </div>
      </div>
    </div>
  `,
})
export class FilterPanelPage {}
