import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import {
  transformerMetaHighlight,
  transformerNotationDiff,
} from '@shikijs/transformers';
import type { AstroUserConfig } from 'astro';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeExternalLinks from 'rehype-external-links';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeUnwrapImages from 'rehype-unwrap-images';
import remarkDirective from 'remark-directive';

// TODO:
// - Add custom remark plugins - https://github.com/chrismwilliams/astro-theme-cactus/tree/main/src/plugins
// - separate plugins into separate modules to reuse with other framework integrations

const markdown: AstroUserConfig<never, never, never>['markdown'] = {
  syntaxHighlight: false,
  rehypePlugins: [
    rehypeHeadingIds,
    [
      rehypeAutolinkHeadings,
      { behavior: 'wrap', properties: { className: ['not-prose'] } },
    ],
    [
      rehypeExternalLinks,
      {
        rel: ['noreferrer', 'noopener'],
        target: '_blank',
      },
    ],
    [
      rehypePrettyCode,
      {
        theme: {
          light: 'rose-pine-dawn',
          dark: 'rose-pine',
        },

        transformers: [transformerNotationDiff(), transformerMetaHighlight()],
      },
    ],
    rehypeUnwrapImages,
  ],
  remarkPlugins: [remarkDirective],
  remarkRehype: {
    footnoteBackContent: '⤴',
    footnoteLabelProperties: {
      className: [''],
    },
  },
};

export default markdown;
