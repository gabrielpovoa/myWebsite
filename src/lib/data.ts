import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";

import swiftlypark from "../../public/swiftlyPark.png";
import prontoja from "../../public/prontoja.png";
import devPetshop from "../../public/devPetShop.png";

export const links = [
  { name: "Home", label: "Início", hash: "#home" },
  { name: "About", label: "Sobre", hash: "#about" },
  { name: "Projects", label: "Projetos", hash: "#projects" },
  { name: "Skills", label: "Habilidades", hash: "#skills" },
  { name: "Experience", label: "Experiência", hash: "#experience" },
  { name: "Contact", label: "Contato", hash: "#contact" },
] as const;

const work = () => React.createElement(CgWorkAlt);

export const experiencesData = [
  {
    title: "Assistente de Suporte · Contato Seguro (Starian)",
    location: "Porto Alegre, RS",
    date: "04/2026 - atual",
    icon: work(),
    highlights: [
      "Suporte técnico e funcional a clientes de um SaaS de canal de denúncias e compliance, em ambiente com dados sensíveis, sigilo e requisitos de LGPD.",
      "Investigação de bugs a partir de logs e regras de negócio, simulando o ambiente do cliente para reproduzir o problema e encaminhar ao time de desenvolvimento um diagnóstico claro.",
      "Levantamento de requisitos, configuração e parametrização dos ambientes de clientes, adequando a plataforma aos processos de cada empresa.",
      "Acompanhamento de casos críticos e condução de reuniões e treinamentos sobre a plataforma.",
    ],
  },
  {
    title: "Tecnólogo em Análise e Desenvolvimento de Sistemas · UniRitter",
    location: "Porto Alegre, RS",
    date: "Concluído em 07/2026",
    icon: React.createElement(LuGraduationCap),
    highlights: [],
  },
  {
    title: "Assistente de TI · TLT Soluções Corporativas",
    location: "Porto Alegre, RS",
    date: "06/2025 - 03/2026",
    icon: work(),
    highlights: [
      "Desenvolvimento do OSIRIS, automação em Python (Tesseract OCR e PyAutoGUI) que lia as ordens de serviço digitalizadas, renomeava os arquivos e os lançava no ERP, eliminando mais de 2 horas de trabalho manual.",
      "Desenvolvimento de dashboards em Power BI e Python para análise de dados e métricas operacionais.",
      "Responsável pela infraestrutura de TI, com suporte remoto e presencial (hardware, software, Windows e redes) e administração de Active Directory: usuários, grupos, permissões e políticas de acesso.",
      "Implantação de ambientes de impressão corporativa (HP, Xerox, Lexmark, SMB), cabeamento e troubleshooting de rede.",
    ],
  },
  {
    title: "Suporte e Atendimento · Able Contact Center",
    location: "Porto Alegre, RS",
    date: "11/2024 - 05/2025",
    icon: work(),
    highlights: [
      "Suporte técnico e funcional multicanal (chat, e-mail e plataformas digitais), com foco em resolução no primeiro contato e cumprimento de SLAs.",
      "Registro e acompanhamento dos atendimentos no HubSpot, mantendo histórico organizado e rastreabilidade.",
      "Apoio no onboarding de clientes e no treinamento de novos colaboradores.",
    ],
  },
  {
    title: "Software Developer · Conselho Regional de Farmácia do RS",
    location: "Porto Alegre, RS",
    date: "10/2024 - 11/2024",
    icon: work(),
    highlights: [],
  },
  {
    title: "Software Developer · Agência FOX3",
    location: "Porto Alegre, RS",
    date: "08/2024 - 10/2024",
    icon: work(),
    highlights: [
      "Desenvolvimento de sites institucionais e comerciais em WordPress e Elementor, do layout à publicação, com atuação majoritariamente autônoma.",
      "Manutenção de lojas Magento (PHP) e correções em sites existentes, com otimização de performance e SEO.",
      "Implantação de versionamento com Git, GitHub e GitFlow no fluxo de entregas.",
    ],
  },
  {
    title: "Analista de TI · Analysis Laboratório",
    location: "Brasil",
    date: "07/2024 - 08/2024",
    icon: work(),
    highlights: [
      "Suporte técnico presencial e remoto, com instalação e configuração de equipamentos, sistemas e impressoras.",
      "Administração de usuários, grupos e políticas no Active Directory e suporte a sistemas internos.",
    ],
  },
  {
    title: "Web Developer · Santins",
    location: "Brasil",
    date: "03/2024 - 07/2024",
    icon: work(),
    highlights: [
      "Desenvolvimento e manutenção de sites e aplicações corporativas, incluindo projetos completos em WordPress, da estrutura à entrega.",
      "Criação de ambientes de homologação e publicação, com testes antes de cada entrega.",
      "Projetos multilíngues (internacionalização), otimização de SEO e performance, levantamento de requisitos e prototipação no Figma.",
    ],
  },
  {
    title: "Web Developer & IT Support (SaaS) · ContaÁgil",
    location: "Canoas, RS (remoto)",
    date: "09/2023 - 03/2024",
    icon: work(),
    highlights: [
      "Desenvolvimento de funcionalidades e manutenção de uma plataforma SaaS em PHP (CodeIgniter), JavaScript e React.",
      "Criação e otimização de queries MySQL.",
      "Investigação e correção de bugs em produção a partir de chamados de clientes, acompanhados no Jira e no Trello.",
      "Participação em code reviews, testes funcionais e cerimônias Scrum, com Git Flow para versionamento e releases.",
    ],
  },
] as const;

export const projectsData = [
  {
    title: "SwiftlyPark",
    url: "https://github.com/gabrielpovoa/swiftlypark/",
    problem:
      "SaaS multiempresa de gestão de estacionamentos: vagas (carros, motos, caminhões e apps), check-in e checkout, mensalistas e BI financeiro, com isolamento total entre empresas.",
    decisions: [
      "Controle de acesso por permissões (RBAC) e trilha de auditoria em MySQL. O suporte só entra no ambiente de um cliente informando o motivo, com prazo de expiração validado a cada requisição e tudo auditado.",
      "Proteção CSRF central no roteador, prepared statements com teste que barra SQL interpolado, e fila de jobs para e-mails (tickets, recibos, senhas) com retry, idempotência e payload criptografado.",
    ],
    tags: ["PHP 8", "MVC", "MySQL", "Docker", "GitHub Actions"],
    imageUrl: swiftlypark,
  },
  {
    title: "ProntoJá",
    url: "https://prontoja.vercel.app/",
    problem:
      "Landing page para uma empresa de serviços técnicos (trabalho em altura, torres, sinalização aérea e pequenos reparos) que precisava apresentar os serviços e receber pedidos de orçamento.",
    decisions: [
      "Todo o conteúdo centralizado em um arquivo de dados tipado, separado dos componentes, para editar textos e imagens sem mexer no layout.",
      "Página gerada de forma estática, com imagens otimizadas pelo next/image e vídeo no topo com imagem de reserva caso o vídeo não carregue.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    imageUrl: prontoja,
  },
  {
    title: "DevPetShop",
    url: "https://github.com/gabrielpovoa/node-ts-canil",
    problem:
      "Catálogo de pet shop com listagem, filtro por tipo de animal e busca por nome, renderizado no servidor.",
    decisions: [
      "Arquitetura MVC com Express: rotas, controllers e model separados, e views em Mustache renderizadas no servidor.",
      "Model tipado com TypeScript (union types para tipo e sexo do animal), o que evita valores inválidos já em tempo de compilação.",
    ],
    tags: ["Node.js", "Express", "TypeScript", "MVC", "Mustache"],
    imageUrl: devPetshop,
  },
] as const;

export const skillGroups = [
  { title: "Back-end", skills: ["PHP", "MySQL", "Node.js"] },
  { title: "Front-end", skills: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { title: "Infra e ferramentas", skills: ["Docker", "Linux", "Git"] },
] as const;
