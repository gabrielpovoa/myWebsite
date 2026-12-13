"use client"
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { motion } from 'framer-motion';

import myself from '../../public/myself.JPEG';
import bune from '../../public/bune.png';

import { HiDownload } from 'react-icons/hi';
import { BsArrowRight, BsLinkedin } from 'react-icons/bs';
import { FaGithubSquare } from 'react-icons/fa';
import { useActiveSectionContext } from '@/contexts/active-section-context';
import { useSectionInView } from '@/lib/hooks/hook';

export const Intro = () => {
    const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
    const { ref } = useSectionInView("Home");

    return (
        <section
            id="home"
            ref={ref}
            className="mb-28 max-w-[50rem] text-center sm:mb-0 scroll-mt-[100rem]"
        >
            <div className="flex items-center justify-center">
                <div className='relative'>
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            type: "tween",
                            duration: 0.2,
                        }}
                    >
                        <Image
                            src={myself}
                            alt='Foto de João Póvoa, de barba e camiseta cinza'
                            width="192"
                            height="192"
                            quality="95"
                            priority={true}
                            title="João Gabriel de Lima Póvoa"
                            className='h-24 w-24 rounded-full border-[0.35rem] border-white object-cover shadow-xl pointer-events-none'
                        />
                    </motion.div>
                    <motion.span
                        className='absolute bottom-0 right-0 '
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            type: "spring",
                            stiffness: 125,
                            delay: 0.1,
                            duration: 0.7,
                        }}
                    >
                        <Image
                            src={bune}
                            alt='Selo circular preto e branco com o sigilo de Bune'
                            width="192"
                            height="192"
                            quality="95"
                            className='h-6 w-6  object-cover shadow-xl'
                        />
                    </motion.span>
                </div>
            </div>


            <motion.div
                className="mb-10 mt-4 px-4"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <p className="text-lg font-medium text-gray-700 dark:text-white/70">Olá, eu sou o João Póvoa.</p>
                <h1 className="mt-2 text-3xl font-bold !leading-[1.2] sm:text-5xl">Desenvolvedor Back-end PHP</h1>
                <p className="mx-auto mt-4 max-w-[38rem] text-lg !leading-[1.6] text-gray-700 sm:text-xl dark:text-white/80">
                    Construo sistemas web seguros e bem modelados, com experiência em SaaS de compliance e proteção de dados.
                </p>
            </motion.div>

            <motion.div
                className="flex flex-col sm:flex-row items-center justify-center gap-2 px-4 text-lg font-medium"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    delay: 0.1,
                }}
            >
                <Link
                    href="#contact"
                    className="group bg-gray-900 text-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-110 hover:bg-gray-950 active:scale-105 transition dark:bg-white/10"
                    onClick={() => {
                        setActiveSection("Contact");
                        setTimeOfLastClick(Date.now());
                    }}
                >
                    Fale comigo{" "}
                    <BsArrowRight className="opacity-70 group-hover:translate-x-1 transition" />
                </Link>

                <a
                    className="group bg-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:scale-110 active:scale-105 transition cursor-pointer borderBlack dark:bg-white/10"
                    href="/CV.pdf"
                    download
                >
                    Baixar CV{" "}
                    <HiDownload className="opacity-60 group-hover:translate-y-1 transition" />
                </a>

                <a
                    className="bg-white p-4 text-gray-700 hover:text-gray-950 flex items-center gap-2 rounded-full focus:scale-[1.15] hover:scale-[1.15] active:scale-105 transition cursor-pointer borderBlack dark:bg-white/10 dark:text-white/60"
                    href="https://www.linkedin.com/in/gabriel-limapovoa/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn de João Póvoa (abre em nova aba)"
                >
                    <BsLinkedin />
                </a>

                <a
                    className="bg-white p-4 text-gray-700 flex items-center gap-2 text-[1.35rem] rounded-full focus:scale-[1.15] hover:scale-[1.15] hover:text-gray-950 active:scale-105 transition cursor-pointer borderBlack dark:bg-white/10 dark:text-white/60"
                    href="https://github.com/gabrielpovoa"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub de João Póvoa (abre em nova aba)"
                >
                    <FaGithubSquare />
                </a>
            </motion.div>

        </section>
    )
}
