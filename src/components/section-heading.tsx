import React from "react";

type SectionHeadingProps = {
  index: string;
  children: React.ReactNode;
  description?: string;
};

export default function SectionHeading({ index, children, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2 font-mono text-sm text-accent-600 dark:text-accent-300">
        {index} <span className="text-zinc-400">{"//"}</span>
      </p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{children}</h2>
      {description && <p className="mt-3 text-zinc-600 dark:text-zinc-400">{description}</p>}
    </div>
  );
}
