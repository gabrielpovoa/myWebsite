"use client"
import React from 'react'
import { motion } from "framer-motion";
import SectionHeading from './section-heading';
import { useSectionInView } from '@/lib/hooks/hook';

export const About = () => {
    const { ref } = useSectionInView("About");

    return (
        <motion.section
            ref={ref}
            className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.175 }}
            id="about"
        >
            <SectionHeading>Sobre mim</SectionHeading>
            <p className="mb-3">
                Sou <span className="font-medium">desenvolvedor back-end</span>, formado em Análise e Desenvolvimento de
                Sistemas pela UniRitter/FAPA. Trabalhei como desenvolvedor PHP e front-end em sistemas web, sites
                WordPress e aplicações em React e Next.js. Também atuei em suporte técnico e infraestrutura, e essa
                experiência me ensinou a investigar problemas a fundo e a enxergar o software do ponto de vista de quem o usa.
            </p>
            <p className="mb-3">
                Hoje atuo no suporte de um SaaS de canal de denúncias e compliance na{" "}
                <span className="font-medium">Contato Seguro (Starian)</span>. Investigo bugs a partir de logs e das
                regras de negócio, simulo o ambiente do cliente para reproduzir e isolar a causa, e entrego ao time de
                desenvolvimento um diagnóstico claro. Também participo de reuniões com clientes e conduzo treinamentos
                sobre a plataforma. Esse trabalho me deu uma base sólida em{" "}
                <span className="font-medium">proteção de dados, controle de acesso e auditoria</span>, que levo para o código.
            </p>
            <p>
                Atualmente aprofundo modelagem de banco de dados, segurança em aplicações web (OWASP Top 10) e
                arquitetura de software, inclusive Spec-Driven Development. Busco uma oportunidade como{" "}
                <span className="font-medium">desenvolvedor back-end PHP</span>, de preferência em produtos que lidem
                com dados sensíveis, compliance ou regulação.
            </p>
        </motion.section>
    )
}
