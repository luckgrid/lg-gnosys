# Design System Action Primitives

## Resources

- [Fluid Action Spacing Calculator](https://utopia.fyi/clamp/calculator/?a=480,2560,1.5%E2%80%943|3%E2%80%946|6%E2%80%949|9%E2%80%9412|12%E2%80%9416|16%E2%80%9419|19%E2%80%9422|22%E2%80%9426|26%E2%80%9429|29%E2%80%9432|32%E2%80%9435|35%E2%80%9438|38%E2%80%9441|41%E2%80%9444|44%E2%80%9447|47%E2%80%9450&p=fs-action)

## Roadmap

- Add additional action colors (i.e. neutral, primary, secondary, etc...)
- add action color variants and modifiers (i.e. solid, outline, text, ghost, etc...)
- update `action-*` based on updated `color-*` and `lines-*` utilities
  - handle modifiers aside from color alpha (i.e. text and border colors)
  - add css rules for setting outline offset spacing
  - add css rules for setting outline width on `focus-visible`
- Break up colors and spacing into separate nested modules.
