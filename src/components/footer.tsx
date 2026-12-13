import React from 'react'

export const Footer = () => {
    const getYear = new Date().getFullYear();

  return (
    <footer className="mb-10 px-4 text-center text-gray-500">
      <small className="mb-2 block text-xs">
        &copy; {getYear} João Póvoa. Todos os direitos reservados.
      </small>
      <p className="text-xs">
        <span className="font-semibold">Sobre este site:</span> feito com
        React e Next.js (App Router e Server Actions), TypeScript, Tailwind CSS,
        Framer Motion, React Email e Resend, hospedado na Vercel.
      </p>
    </footer>
  )
}
