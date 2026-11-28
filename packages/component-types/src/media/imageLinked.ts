import type { TypographyComponent } from '../core/typographyComponent.ts';

/** imageLinked.js — imageLinkedComponent */
export interface ImageLinkedProps {
  src: string;
  altText?: string;
  /** Destination of the anchor wrapping the image. Defaults to `{href}` in simple-tags. */
  href?: string;
}
export type ImageLinkedComponent = TypographyComponent<ImageLinkedProps>;
