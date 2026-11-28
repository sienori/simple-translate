import { pinyin } from "pinyin-pro";

// Full-width punctuation that should hug the preceding syllable ("nǐ hǎo ma？").
// Matches a single space only: the whitespace is collapsed first, so every regex below
// runs in linear time even on selections that contain huge runs of whitespace.
const SPACE_BEFORE_CJK_PUNCTUATION = / ([，。！？、；：）】」』》”’])/g;

/**
 * Whether a detected source language code refers to Chinese.
 * Google returns "zh", "zh-CN" or "zh-TW"; DeepL returns "zh".
 */
export const isChineseLang = (lang: string): boolean => lang.split("-")[0].toLowerCase() === "zh";

/**
 * Convert Chinese text to Hanyu Pinyin with tone marks.
 * Line breaks are preserved and non-Chinese text is passed through unchanged.
 * Returns an empty string when the text has no Han characters.
 */
export const toPinyin = (text: string): string => {
  if (!/\p{Script=Han}/u.test(text)) return "";

  return text
    .split("\n")
    .map(line =>
      pinyin(line, { toneType: "symbol", nonZh: "consecutive" })
        .replace(/\s+/g, " ")
        .replace(SPACE_BEFORE_CJK_PUNCTUATION, "$1")
        .trim()
    )
    .join("\n");
};
