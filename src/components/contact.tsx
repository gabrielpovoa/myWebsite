"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks/hook";

const whatsappUrl = "https://wa.me/5551990140347?text=Ol%C3%A1%2C%20Jo%C3%A3o.%20%0ATudo%20bem%3F";

export const Contact = () => {
    const { ref } = useSectionInView("Contact");

    return (
        <motion.section
            id="contact"
            ref={ref}
            className="mb-20 sm:mb-28 w-[min(100%,38rem)] text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
        >
            <SectionHeading>Contato</SectionHeading>

            <p className="text-gray-700 -mt-6 dark:text-white/80">
                Quer conversar sobre uma vaga ou um projeto? Me chame no WhatsApp.
            </p>

            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mx-auto mt-8 flex w-fit items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-white outline-none transition hover:scale-110 hover:bg-gray-950 focus:scale-110 active:scale-105 dark:bg-white/10"
            >
                <FaWhatsapp className="text-xl" />
                Conversar no WhatsApp
            </a>
        </motion.section>
    );
};
