# Design System Workspaces

This workspace is for modular Design System stylesheets integrated with Tailwind CSS v4. Only `theme.css`, `utilities.css`, and `variants.css` stylsheets are dependant on Tailwind CSS. The rest of the stylesheets can be used without Tailwind CSS.

## Workspaces Architecture

### Directory Structure

```text
design-system/
  ├── core/                 # Core package for the design-system
  │   ├── astro-web/
  │   ├── next-web/
  │   └── solid-web/
  ├── primitives/           # Primitive styles used to group ui components
  │   ├── biome/
  │   ├── env/
  │   └── typescript/
  ├── themes/               # Themes which can override core and primitive properties and theme variables
  │   ├── core/
  │   ├── primitives/
  │   ├── themes/
  │   └── ui/
  ├── ui/                   # UI component stylesheets used to style components in ui and apps workspaces
  │   ├── ai/
  │   └── analytics/
  └── biome.jsonc           # Bome lint rules and overrides for TailwindCSS
```

### Stylesheet Organization

Stylesheets are divided into layers, which can be easily integrated with Tailwind CSS

```text
base.css
components.css
plugins.css
properties.css
source.css
theme.css
utilities.css
variants.css
```

## Roadmap

- Add more rules specific to the Design Sytem workspace inside `./cursor/rules` to help with AI agent context.
- Setup scripts to build stylesheets with options to remove tailwind, tree shake unwanted css, and configure options (i.e. modular scale, themes, etc..) for distributed CSS.
- UI package should build and export styles for each ui component/primitive, so design system can be used as a dev dependency inside ui packages. This will reduce the number of design system dependencies and css config that each app has to handle currently to get styled ui components.
- Create a separate repo for the design-system workspace to open source as a framework agnostic css (with optional tailwind) solution.
  - Setup as a registry and create a cli to add the design-system workspace into your own monorepo project (start with turborepo).
  - Publish as an npm package as an alternative for the monorepo registry solution.

## Kudos

- [DaisyUI](https://daisyui.com) - A framwork agnostic, CSS only solution to UI component styles using Tailwind CSS.
- [MDN CSS Docs](https://developer.mozilla.org/en-US/docs/Web/CSS) - Docs and references for using latest and upcoming CSS features.
- [TailwindCSS](https://tailwindcss.com) - A CSS utility library for creating Design System theme tokens and utilties.
- [Utopia](https://utopia.fyi) - Resources and tools for fluid, responsive design using CSS clamp function.
