import {
  transformerMetaHighlight,
  transformerNotationDiff,
} from "@shikijs/transformers";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeExternalLinks from "rehype-external-links";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeUnwrapImages from "rehype-unwrap-images";

const rehypeAutoLinkHeadingsOptions = {
  behavior: "wrap",
  properties: { className: ["not-prose"] },
};

const rehypeExternalLinksOptions = {
  rel: ["noreferrer", "noopener"],
  target: "_blank",
};

// TODO: set default light and dark theme for code blocks
const rehypePrettyCodeThemeOptions = {
  light: "rose-pine-dawn",
  dark: "rose-pine",
};

const rehypePrettyCodeTransformers: unknown[] = [
  transformerNotationDiff(),
  transformerMetaHighlight(),
];

const rehypePrettyCodeOptions: unknown = {
  theme: rehypePrettyCodeThemeOptions,
  transformers: rehypePrettyCodeTransformers,
};

const rehypePlugins: unknown[] = [
  [rehypeAutolinkHeadings, rehypeAutoLinkHeadingsOptions],
  [rehypeExternalLinks, rehypeExternalLinksOptions],
  [rehypePrettyCode, rehypePrettyCodeOptions],
  rehypeUnwrapImages,
];

export {
  rehypeAutoLinkHeadingsOptions,
  rehypeExternalLinksOptions,
  rehypePrettyCodeThemeOptions,
  rehypePrettyCodeTransformers,
  rehypePrettyCodeOptions,
};

export default rehypePlugins;
