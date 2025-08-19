# Design System Spacing

## Resources

- [Fluid Line Spacing Calculator](https://utopia.fyi/clamp/calculator/?a=480,2560,0.5%E2%80%942.5|1%E2%80%943|1.5%E2%80%943.5|2%E2%80%944|2.5%E2%80%944.5|3%E2%80%945|3.5%E2%80%945.5|4%E2%80%946|4.5%E2%80%946.5|5%E2%80%947|5.5%E2%80%947.5|6%E2%80%948|6.5%E2%80%948.5|7%E2%80%949|7.5%E2%80%949.5|8%E2%80%9410|8.5%E2%80%9410.5|9%E2%80%9411|9.5%E2%80%9411.5|10%E2%80%9412&p=fs-lin)
- [Fluid Curve Spacing Calculator](https://utopia.fyi/clamp/calculator/?a=480,2560,2%E2%80%946|4%E2%80%948|6%E2%80%9410|8%E2%80%9412|10%E2%80%9414|12%E2%80%9416|14%E2%80%9418|16%E2%80%9420|18%E2%80%9422|20%E2%80%9424|22%E2%80%9426|24%E2%80%9428|26%E2%80%9430|28%E2%80%9432|30%E2%80%9434|32%E2%80%9436&p=fs-curve)
- [Fluid Media Spacing Calculator](https://utopia.fyi/clamp/calculator/?a=480,2560,12%E2%80%9424%7C16%E2%80%9432%7C24%E2%80%9448%7C32%E2%80%9464%7C48%E2%80%9496%7C64%E2%80%94128%7C72%E2%80%94144%7C96%E2%80%94192%7C128%E2%80%94256%7C192%E2%80%94384%7C256%E2%80%94512&p=fs-media)

## Roadmap

- Add fallback values for each breakpoint for fluid spacing properties
- Add dark/light support to theme shadow colors - define shadow color variables in `../colors`
- Replace hardcoded fluid spacing variables with a css function for creating fluid spacing variables
- Move shadow variables inside `./theme.css` to box primitives inside `@ds/primitives/box/theme.css`
