import { Base, Meta, MetaProvider, Title } from "@solidjs/meta";
import type { JSX } from "solid-js";

export type SeoProps = {
  title?: string;
  description?: string;
  children?: JSX.Element;
  url?: string;
};

export function Seo(props: SeoProps) {
  return (
    <MetaProvider>
      {props.url && <Base href={props.url} />}
      {props.title && <Title>{props.title}</Title>}
      {props.description && (
        <Meta content={props.description} name="description" />
      )}
      {props.children}
    </MetaProvider>
  );
}
