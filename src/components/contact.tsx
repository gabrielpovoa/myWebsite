"use client";

import React from "react";
import { FaWhatsapp, FaGithub } from "react-icons/fa";
import { BsLinkedin } from "react-icons/bs";
import { Reveal } from "./reveal";
import { useSectionInView } from "@/lib/hooks/hook";

const whatsappUrl = "https://wa.me/5551990140347?text=Ol%C3%A1%2C%20Jo%C3%A3o.%20%0ATudo%20bem%3F";

export const Contact = () => {
  const { ref } = useSectionInView("Contact");

  return (
    <section id="contact" ref={ref} className="container-page py-24">
      <Reveal className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-900 px-6 py-16 text-center text-white sm:px-12 dark:border-white/10">
        <div aria-hidden className="absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-accent-500/40 blur-[100px]" />

        <div className="relative">
          <p className="font-mono text-sm text-accent-300">05 {"//"} Contato</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Vamos conversar sobre uma vaga ou um projeto?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-300">
            O jeito mais rápido de falar comigo é pelo WhatsApp. Também estou no LinkedIn e no GitHub.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-accent-100"
            >
              <FaWhatsapp className="text-lg text-emerald-600" />
              Conversar no WhatsApp
            </a>
            <a
              href="https://www.linkedin.com/in/gabriel-limapovoa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de João Póvoa (abre em nova aba)"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-white/50"
            >
              <BsLinkedin />
            </a>
            <a
              href="https://github.com/gabrielpovoa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de João Póvoa (abre em nova aba)"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-lg transition hover:border-white/50"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
