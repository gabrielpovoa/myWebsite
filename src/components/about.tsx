"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { Reveal } from "./reveal";
import { useSectionInView } from "@/lib/hooks/hook";

const facts = [
  { label: "Atualmente", value: "Suporte em SaaS de compliance · Contato Seguro (Starian)" },
  { label: "Formação", value: "Tecnólogo em ADS · UniRitter/FAPA, 07/2026" },
  { label: "Foco", value: "Back-end PHP, modelagem de dados e segurança (OWASP Top 10)" },
  { label: "Local", value: "Porto Alegre, RS" },
];

export const About = () => {
  const { ref } = useSectionInView("About");

  return (
    <section id="about" ref={ref} className="container-page py-24">
      <SectionHeading index="01">Sobre mim</SectionHeading>

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          <p>
            Sou <strong className="font-semibold text-zinc-900 dark:text-white">desenvolvedor back-end</strong>, formado em
            Análise e Desenvolvimento de Sistemas pela UniRitter/FAPA. Trabalhei como desenvolvedor PHP e front-end em
            sistemas web, sites WordPress e aplicações em React e Next.js. Também atuei em suporte técnico e
            infraestrutura, e essa experiência me ensinou a investigar problemas a fundo e a enxergar o software do ponto
            de vista de quem o usa.
          </p>
          <p>
            Hoje atuo no suporte de um SaaS de canal de denúncias e compliance na{" "}
            <strong className="font-semibold text-zinc-900 dark:text-white">Contato Seguro (Starian)</strong>. Investigo
            bugs a partir de logs e das regras de negócio, simulo o ambiente do cliente para reproduzir e isolar a causa,
            e entrego ao time de desenvolvimento um diagnóstico claro. Também participo de reuniões com clientes e conduzo
            treinamentos sobre a plataforma. Esse trabalho me deu uma base sólida em{" "}
            <strong className="font-semibold text-zinc-900 dark:text-white">
              proteção de dados, controle de acesso e auditoria
            </strong>
            , que levo para o código.
          </p>
          <p>
            Atualmente aprofundo modelagem de banco de dados, segurança em aplicações web (OWASP Top 10) e arquitetura de
            software, inclusive Spec-Driven Development. Busco uma oportunidade como{" "}
            <strong className="font-semibold text-zinc-900 dark:text-white">desenvolvedor back-end PHP</strong>, de
            preferência em produtos que lidem com dados sensíveis, compliance ou regulação.
          </p>
        </Reveal>

        <Reveal className="h-fit">
          <dl className="card divide-y divide-zinc-200 dark:divide-white/10">
            {facts.map((fact) => (
              <div key={fact.label} className="px-6 py-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-500">{fact.label}</dt>
                <dd className="mt-1 text-zinc-800 dark:text-zinc-200">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
};
