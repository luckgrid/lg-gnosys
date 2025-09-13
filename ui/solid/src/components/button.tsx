import { cn } from "@utils/ui";
import type { Component, JSX } from "solid-js";
import { splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";

export type ButtonProps = JSX.IntrinsicElements["button"] &
  JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
    children?: JSX.Element;
    class?: string;
    ref?: (el: HTMLButtonElement) => void;
    asChild?: keyof JSX.IntrinsicElements | Component<Record<string, unknown>>;
  };

export function Button(props: ButtonProps) {
  const [local, others] = splitProps(props, [
    "children",
    "class",
    "ref",
    "asChild",
  ]);

  return (
    <Dynamic
      class={cn("button", local?.class)}
      component={local.asChild || "button"}
      ref={local.ref}
      {...others}
    >
      {local.children}
    </Dynamic>
  );
}

export function NeutralButton(props: ButtonProps) {
  return <Button class="button-neutral" {...props} />;
}

export function PrimaryButton(props: ButtonProps) {
  return <Button class="button-primary" {...props} />;
}

export function SecondaryButton(props: ButtonProps) {
  return <Button class="button-secondary" {...props} />;
}

export function AccentButton(props: ButtonProps) {
  return <Button class="button-accent" {...props} />;
}

export function DangerButton(props: ButtonProps) {
  return <Button class="button-danger" {...props} />;
}
