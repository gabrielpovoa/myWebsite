import React from "react";

export const Footer = () => (
  <footer className="border-t border-zinc-200 dark:border-white/10">
    <div className="container-page flex flex-col gap-2 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
      <p>&copy; {new Date().getFullYear()} João Póvoa. Todos os direitos reservados.</p>
      <p className="font-mono text-xs">Next.js · TypeScript · Tailwind CSS · Vercel</p>
    </div>
  </footer>
);
