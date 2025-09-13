import { toString as mdastToString } from "mdast-util-to-string";
import type { ReadTimeResults } from "reading-time";
import getReadingTime from "reading-time";

type ReadingTimeCallback = (
  readingTime: ReadTimeResults,
  data: unknown
) => void;

export function remarkReadingTime(callback?: ReadingTimeCallback) {
  return (tree: unknown, { data }: { data: unknown }) => {
    const textOnPage = mdastToString(tree);
    const readingTime = getReadingTime(textOnPage);

    if (typeof callback === "function") {
      callback(readingTime, data);
    }
  };
}

export default remarkReadingTime;
