import { type RehypePlugin, rehypeHeadingIds } from "@astrojs/markdown-remark";
import rehypePlugins from "@lib/markdown/rehype/plugins";
import remarkPlugins from "@lib/markdown/remark/plugins";
import { remarkReadingTime } from "@lib/markdown/remark/reading-time";
import type { AstroUserConfig } from "astro";

const markdown: AstroUserConfig<never, never, never>["markdown"] = {
  syntaxHighlight: false,
  rehypePlugins: [rehypeHeadingIds, ...(rehypePlugins as RehypePlugin[])],
  remarkPlugins: [
    ...remarkPlugins,
    remarkReadingTime((readingTime, data) => {
      const astroData = data as {
        astro?: { frontmatter?: Record<string, unknown> };
      };

      // Ensure astro object exists before accessing frontmatter
      if (!astroData.astro) {
        astroData.astro = {};
      }

      if (!astroData.astro.frontmatter) {
        astroData.astro.frontmatter = {};
      }

      astroData.astro.frontmatter.readingTime = readingTime.text;
      astroData.astro.frontmatter.readingTimeMinutes = readingTime.minutes;
      astroData.astro.frontmatter.wordCount = readingTime.words;
    }),
  ],
  remarkRehype: {
    footnoteBackContent: "⤴",
    footnoteLabelProperties: {
      className: [""],
    },
  },
};

export default markdown;
