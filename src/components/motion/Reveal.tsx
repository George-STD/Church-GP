import type { ComponentProps } from "react";

interface RevealProps extends ComponentProps<"div"> {
  delay?: number;
}

/** Plain container wrapper without scroll-entrance animation. */
export function Reveal({ delay: _delay, children, ...rest }: RevealProps) {
  void _delay;
  return <div {...rest}>{children}</div>;
}
