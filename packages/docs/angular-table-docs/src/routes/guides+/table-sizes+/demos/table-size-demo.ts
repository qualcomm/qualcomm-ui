import {Component} from "@angular/core"

import type {QdsTableSize} from "@qualcomm-ui/qds-core/table"

import {TableSizeExample} from "./table-size-example"

@Component({
  imports: [TableSizeExample],
  selector: "table-size-demo",
  template: `
    <div class="flex w-full flex-col gap-8">
      @for (size of sizes; track size) {
        <table-size-example [size]="size" />
      }
    </div>
  `,
})
export class TableSizeDemo {
  readonly sizes: QdsTableSize[] = ["sm", "md", "lg"]
}
