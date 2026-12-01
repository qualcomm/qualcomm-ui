---
"@qualcomm-ui/core": patch
---

fix(combobox): clear the value when the user empties the input in single selection. Previously, blurring an emptied input restored the selected label. Not applied when both `value` and `inputValue` are controlled.
