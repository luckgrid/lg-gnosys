import { cn } from "@utils/ui";
import type { JSX } from "solid-js";
import { splitProps } from "solid-js";

export type LinkProps = JSX.IntrinsicElements["a"] & {
  children?: JSX.Element;
  class?: string;
  ref?: (el: HTMLAnchorElement) => void;
};

export function Link(props: LinkProps) {
  const [local, others] = splitProps(props, ["children", "class", "href"]);

  return (
    <a class={cn("link", local.class)} href={local.href} {...others}>
      {local.children}
    </a>
  );
}

export function ButtonLink(props: LinkProps) {
  const [local, others] = splitProps(props, ["children", "class", "href"]);

  return (
    <a class={cn("button", local.class)} href={local.href} {...others}>
      {local.children}
    </a>
  );
}

export type NavLinkProps = LinkProps & {
  active?: boolean;
};

export function NavLink(props: NavLinkProps) {
  const [local, others] = splitProps(props, [
    "children",
    "class",
    "href",
    "active",
  ]);

  return (
    <a
      class={cn(
        "link nav-link",
        local.active && "text-accent underline",
        local.class
      )}
      href={local.href}
      {...others}
    >
      {local.children}
    </a>
  );
}

export function TextLink(props: LinkProps) {
  const [local, others] = splitProps(props, ["children", "class", "href"]);

  return (
    <a
      class={cn("link text-link hover:text-accent", local.class)}
      href={local.href}
      {...others}
    >
      {local.children}
    </a>
  );
}
