"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { HiDownload } from "react-icons/hi";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";

import myself from "../../public/myself.JPEG";
import bune from "../../public/bune.png";
import { useActiveSectionContext } from "@/contexts/active-section-context";
import { useSectionInView } from "@/lib/hooks/hook";

/* Small PHP snippet that sums up the profile; colors are applied per token. */
const K = ({ children }: { children: React.ReactNode }) => <span className="text-accent-300">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-emerald-300">{children}</span>;
const V = ({ children }: { children: React.ReactNode }) => <span className="text-sky-300">{children}</span>;
const C = ({ children }: { children: React.ReactNode }) => <span className="text-zinc-500">{children}</span>;

const CodeCard = () => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl shadow-accent-900/20">
    <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
      <span className="h-3 w-3 rounded-full bg-red-400/80" />
      <span className="h-3 w-3 rounded-full bg-amber-400/80" />
      <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
      <span className="ml-2 font-mono text-xs text-zinc-500">Developer.php</span>
    </div>
    <pre className="overflow-x-auto p-5 font-mono text-[0.72rem] leading-relaxed text-zinc-200 sm:text-sm">
      <code>
        <C>{"<?php"}</C>
        {"\n\n"}
        <K>final class</K> JoaoPovoa{"\n"}
        {"{\n"}
        {"    "}<K>public string</K> <V>$role</V> = <S>{"'Back-end PHP'"}</S>;{"\n\n"}
        {"    "}<K>public array</K> <V>$stack</V> = [{"\n"}
        {"        "}<S>{"'PHP'"}</S>, <S>{"'MySQL'"}</S>, <S>{"'Docker'"}</S>,{"\n"}
        {"    "}];{"\n\n"}
        {"    "}<K>public array</K> <V>$focus</V> = [{"\n"}
        {"        "}<S>{"'LGPD'"}</S>, <S>{"'RBAC'"}</S>, <S>{"'auditoria'"}</S>,{"\n"}
        {"    "}];{"\n"}
        {"}"}
      </code>
    </pre>
  </div>
);

export const Intro = () => {
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
  const { ref } = useSectionInView("Home");

  return (
    <section id="home" ref={ref} className="container-page grid items-center gap-14 pb-24 pt-36 sm:pt-40 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <div className="mb-6 flex items-center gap-4">
          <div className="relative">
            <Image
              src={myself}
              alt="Foto de João Póvoa, de barba e camiseta cinza"
              width={160}
              height={160}
              quality={90}
              priority
              className="h-16 w-16 rounded-full border-2 border-white object-cover shadow-lg dark:border-zinc-800"
            />
            <Image
              src={bune}
              alt="Selo circular preto e branco com o sigilo de Bune"
              width={48}
              height={48}
              className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-white"
            />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Aberto a vagas back-end
          </span>
        </div>

        <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400">Olá, eu sou o João Póvoa.</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
          Desenvolvedor{" "}
          <span className="whitespace-nowrap bg-gradient-to-r from-accent-500 to-accent-700 bg-clip-text text-transparent dark:from-accent-300 dark:to-accent-500">
            Back-end PHP
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          Construo sistemas web seguros e bem modelados, com experiência em SaaS de compliance e proteção de dados.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="#contact"
            className="btn-primary group"
            onClick={() => {
              setActiveSection("Contact");
              setTimeOfLastClick(Date.now());
            }}
          >
            Fale comigo
            <BsArrowRight className="transition group-hover:translate-x-1" />
          </Link>
          <a href="/CV.pdf" download className="btn-secondary group">
            Baixar CV
            <HiDownload className="transition group-hover:translate-y-0.5" />
          </a>
          <a
            className="btn-icon"
            href="https://www.linkedin.com/in/gabriel-limapovoa/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de João Póvoa (abre em nova aba)"
          >
            <BsLinkedin />
          </a>
          <a
            className="btn-icon"
            href="https://github.com/gabrielpovoa"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de João Póvoa (abre em nova aba)"
          >
            <FaGithub />
          </a>
        </div>
      </div>

      <div className="relative">
        <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-accent-500/25 via-transparent to-emerald-400/10 blur-2xl" />
        <CodeCard />
      </div>
    </section>
  );
};
