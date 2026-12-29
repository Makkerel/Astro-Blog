// @ts-nocheck
import Link from "../components/link.astro";
import Blockquote from "../components/blockquote.astro";
import UnorderedListItem from "../components/unorderedListItem.astro";

export const mdxComponents = {
  a: Link,
  blockquote: Blockquote,
  li: UnorderedListItem,
};
