import { cn } from "@utils/ui";
import type { JSX } from "solid-js";
import { splitProps } from "solid-js";

type BaseProps = {
  children?: JSX.Element;
  class?: string;
};

export type HeaderProps = JSX.IntrinsicElements["header"] & BaseProps;

export function Header(props: HeaderProps) {
  const [local, others] = splitProps(props, ["children", "class"]);

  return (
    <header class={cn("flex-bar", local.class)} {...others}>
      {local.children}
    </header>
  );
}

export type MainProps = JSX.IntrinsicElements["main"] & BaseProps;

export function Main(props: MainProps) {
  const [local, others] = splitProps(props, ["children", "class"]);

  return <main class={cn("flex-box", local.class)} {...others} />;
}

export type FooterProps = JSX.IntrinsicElements["footer"] & BaseProps;

export function Footer(props: FooterProps) {
  const [local, others] = splitProps(props, ["children", "class"]);

  return (
    <footer class={cn("flex-bar", local.class)} {...others}>
      {local.children}
    </footer>
  );
}
