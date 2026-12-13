import React from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
};

/**
 * Fades content in as it scrolls into view using CSS scroll-driven animations.
 * Browsers without support (and users who prefer reduced motion) just see the content:
 * nothing depends on JavaScript to become visible.
 */
export const Reveal = ({ children, className = "" }: RevealProps) => (
  <div className={`reveal ${className}`}>{children}</div>
);
