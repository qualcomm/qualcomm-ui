import {Component} from "@angular/core"

import {CheckboxGroupFilterDemo} from "@qualcomm-ui/angular-docs/components+/filters+/filter-controls+/demos/checkbox-group-filter-demo"
import {CheckboxTreeFilterDemo} from "@qualcomm-ui/angular-docs/components+/filters+/filter-controls+/demos/checkbox-tree-filter-demo"
import {ComboboxFilterDemo} from "@qualcomm-ui/angular-docs/components+/filters+/filter-controls+/demos/combobox-filter-demo"
import {DateFilterDemo} from "@qualcomm-ui/angular-docs/components+/filters+/filter-controls+/demos/date-filter-demo"
import {RadioGroupFilterDemo} from "@qualcomm-ui/angular-docs/components+/filters+/filter-controls+/demos/radio-group-filter-demo"
import {SelectFilterDemo} from "@qualcomm-ui/angular-docs/components+/filters+/filter-controls+/demos/select-filter-demo"
import {SliderFilterDemo} from "@qualcomm-ui/angular-docs/components+/filters+/filter-controls+/demos/slider-filter-demo"
import {TextInputFilterDemo} from "@qualcomm-ui/angular-docs/components+/filters+/filter-controls+/demos/text-input-filter-demo"

@Component({
  imports: [
    CheckboxGroupFilterDemo,
    CheckboxTreeFilterDemo,
    ComboboxFilterDemo,
    DateFilterDemo,
    RadioGroupFilterDemo,
    SelectFilterDemo,
    SliderFilterDemo,
    TextInputFilterDemo,
  ],
  selector: "app-filter-controls",
  template: `
    <div class="container">
      <div class="section">
        <h2 class="section-title">Checkbox Group Filter</h2>
        <div class="demo-container">
          <checkbox-group-filter-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Checkbox Tree Filter</h2>
        <div class="demo-container">
          <checkbox-tree-filter-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Combobox Filter</h2>
        <div class="demo-container">
          <combobox-filter-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Date Filter</h2>
        <div class="demo-container">
          <date-filter-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Radio Group Filter</h2>
        <div class="demo-container">
          <radio-group-filter-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Select Filter</h2>
        <div class="demo-container">
          <select-filter-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Slider Filter</h2>
        <div class="demo-container">
          <slider-filter-demo />
        </div>
      </div>
      <div class="section">
        <h2 class="section-title">Text Input Filter</h2>
        <div class="demo-container">
          <text-input-filter-demo />
        </div>
      </div>
    </div>
  `,
})
export class FilterControlsPage {}
