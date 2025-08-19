# Design System Typography

## Resources

- [Fluid Type Scale Calculator](https://www.fluid-type-scale.com/calculate?minFontSize=16&minWidth=480&minRatio=1.25&maxFontSize=22&maxWidth=2560&maxRatio=1.333&steps=2xs%2Cxs%2Csm%2Cbase%2Cmd%2Clg%2Cxl%2C2xl%2C3xl%2C4xl%2C5xl%2C6xl&baseStep=base&prefix=ts&useContainerWidth=false&includeFallbacks=true&useRems=true&remValue=16&decimals=2&previewFont=Inter&previewText=Almost+before+we+knew+it%2C+we+had+left+the+ground&previewWidth=2560)
- [Fluid Type Scale Generator](https://typescale.com/)
- [Modular Type Scale Generator](https://precise-type.com/modular-scale.html)

## Roadmap

- Add `line-height` and `letter-spacing` fluid scales with fallback values - see [this article](https://medium.com/@joaopegb/a-complete-guide-to-build-a-fluid-typography-system-in-elementor-c8254c8d76dc) for details.
- Setup AI agent with functions to transform user typography inputs into fluid typography scales using clamp with fallback values.
- Define a typography schemas that designers will typically use that agent can read and transform into a fluid typography scale css variables.
- Integrate fluid scale functions with an agentic ai cli to generate typography stylesheets on command.
- Replace static typography theme variables (inside `./theme.css`) with dynamic functional utilities (inside `./utilities.css`).
