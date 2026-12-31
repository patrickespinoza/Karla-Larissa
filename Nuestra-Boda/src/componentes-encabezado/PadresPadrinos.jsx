
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, UsersRound } from "lucide-react";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY XV PLUMBAGO
// ==========================================

const NOMBRE = "Karla Larissa";

const padres = {
  titulo: "Mis padres",
  padre: "Ángel Martinez",
  madre: "Loreto Galindo",
};

const madrina = {
  titulo: "Mi madrina de velación",
  nombre: "Felipa Martinez",
};

const textos = {
  titulo: "Mis padres y madrina",

  descripcion:
    "Con la bendición de Dios y el amor de quienes me han acompañado en cada paso de mi vida.",

  fraseFinal:
    "Gracias por acompañarme con amor en este momento tan especial.",
};

// ==========================================
// PALETA DE COLORES
// ==========================================

const COLORES = {
  plumbago: "#6482AC",
  azulProfundo: "#36547C",
  azulSuave: "#BCCDE2",
  marfil: "#F6F3EE",
  blanco: "#FFFFFF",
};

// ==========================================
// ANIMACIONES
// ==========================================

const animacion = {
  oculto: {
    opacity: 0,
    y: 25,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// ORNAMENTO DECORATIVO
// ==========================================

const Ornamento = () => (
  <div className="flex items-center justify-center gap-2">

    <span
      className="
        h-px w-14
        bg-gradient-to-r
        from-transparent
        to-[#6482AC]/80
        sm:w-24
      "
    />

    <svg
      width="46"
      height="18"
      viewBox="0 0 46 18"
      fill="none"
      aria-hidden="true"
      className="text-[#6482AC]"
    >
      <path
        d="M23 3 L29 9 L23 15 L17 9 Z"
        stroke="currentColor"
        strokeWidth="1"
      />

      <path
        d="M17 9 C10 1 3 4 6 9 C9 14 13 12 17 9"
        stroke="currentColor"
        strokeWidth="0.9"
      />

      <path
        d="M29 9 C36 1 43 4 40 9 C37 14 33 12 29 9"
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>

    <span
      className="
        h-px w-14
        bg-gradient-to-l
        from-transparent
        to-[#6482AC]/80
        sm:w-24
      "
    />

  </div>
);

// ==========================================
// ESQUINAS DECORATIVAS
// ==========================================

const Esquina = ({ className }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    aria-hidden="true"
    className={`
      pointer-events-none
      absolute
      w-[65px]
      text-[#6482AC]
      sm:w-[95px]
      ${className}
    `}
  >
    <g
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 98 V2 H98" />

      <path
        d="
          M2 65
          C38 65 65 38 65 2
        "
      />

      <path
        d="
          M2 40
          C25 48 48 25 40 2
        "
      />

      <path
        d="
          M2 22
          C15 28 28 15 22 2
        "
      />

      <path
        d="
          M7 7
          C37 0 40 40 7 7
        "
      />

      <path
        d="
          M13 56
          C35 51 51 35 56 13
        "
        opacity="0.5"
      />

      <path
        d="
          M8 80
          L12 85
          L8 90
          L4 85 Z
        "
      />

      <path
        d="
          M80 8
          L85 12
          L90 8
          L85 4 Z
        "
      />
    </g>

    <circle
      cx="70"
      cy="9"
      r="2"
      fill="currentColor"
    />

    <circle
      cx="9"
      cy="70"
      r="2"
      fill="currentColor"
    />
  </svg>
);

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Padres = () => {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        px-7 py-20
        text-center
        sm:px-12
        sm:py-28
        md:py-32
      "
      style={{
        backgroundColor: COLORES.marfil,
        color: COLORES.azulProfundo,
      }}
    >

      {/* ======================================
          TIPOGRAFÍAS
      ====================================== */}

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:wght@400;500;600&display=swap");

        .xv-padres-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-padres-serif {
          font-family: "Cormorant Garamond", Georgia, serif;
        }
      `}</style>

      {/* ======================================
          MARCO DECORATIVO
      ====================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-4
          border border-[#6482AC]/35
          sm:inset-6
          md:inset-8
        "
      />

      {/* ======================================
          ESQUINAS ORNAMENTALES
      ====================================== */}

      <Esquina
        className="
          left-5 top-5
          sm:left-7 sm:top-7
          md:left-9 md:top-9
        "
      />

      <Esquina
        className="
          right-5 top-5
          -scale-x-100
          sm:right-7 sm:top-7
          md:right-9 md:top-9
        "
      />

      <Esquina
        className="
          bottom-5 left-5
          -scale-y-100
          sm:bottom-7 sm:left-7
          md:bottom-9 md:left-9
        "
      />

      <Esquina
        className="
          bottom-5 right-5
          rotate-180
          sm:bottom-7 sm:right-7
          md:bottom-9 md:right-9
        "
      />

      {/* ======================================
          CONTENIDO PRINCIPAL
      ====================================== */}

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* ======================================
            ENCABEZADO
        ====================================== */}

        <motion.div
          variants={animacion}
          initial="oculto"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >

          {/* ICONO FAMILIAR */}

          <UsersRound
            size={36}
            strokeWidth={1.2}
            className="
              mx-auto mb-6
              text-[#6482AC]
            "
          />

          {/* TÍTULO PRINCIPAL */}

          <h2
            className="
              xv-padres-script
              text-[43px]
              leading-tight
              text-[#36547C]
              sm:text-[60px]
              md:text-[72px]
            "
          >
            {textos.titulo}
          </h2>

          {/* DIVISOR */}

          <div className="my-6">
            <Ornamento />
          </div>

          {/* DESCRIPCIÓN */}

          <p
            className="
              xv-padres-serif
              mx-auto
              max-w-xl
              text-[20px]
              font-medium
              leading-relaxed
              text-[#36547C]
              sm:text-[24px]
            "
          >
            {textos.descripcion}
          </p>

        </motion.div>

        {/* ======================================
            PADRES Y MADRINA
        ====================================== */}

        <div
          className="
            mx-auto mt-12
            grid max-w-4xl
            grid-cols-1
            items-center
            md:mt-16
            md:grid-cols-2
          "
        >

          {/* ======================================
              PADRES DE LA QUINCEAÑERA
          ====================================== */}

          <motion.div
            variants={animacion}
            initial="oculto"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="
              flex flex-col
              items-center
              justify-center
              px-2 py-5
              sm:px-6
              md:border-r
              md:border-[#6482AC]/35
            "
          >

            {/* TÍTULO */}

            <h3
              className="
                xv-padres-serif
                mb-8
                text-[15px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#6482AC]
                sm:text-[18px]
              "
            >
              {padres.titulo}
            </h3>

            {/* PAPÁ */}

            <p
              className="
                xv-padres-script
                text-[39px]
                leading-tight
                text-[#36547C]
                sm:text-[48px]
                md:text-[52px]
              "
            >
              {padres.padre}
            </p>

            {/* AMPERSAND */}

            <span
              className="
                xv-padres-script
                my-3
                text-[38px]
                leading-none
                text-[#6482AC]
                sm:text-[44px]
              "
            >
              &amp;
            </span>

            {/* MAMÁ */}

            <p
              className="
                xv-padres-script
                text-[39px]
                leading-tight
                text-[#36547C]
                sm:text-[48px]
                md:text-[52px]
              "
            >
              {padres.madre}
            </p>

          </motion.div>

          {/* ======================================
              DIVISOR PARA MÓVILES
          ====================================== */}

          <div className="my-8 md:hidden">
            <Ornamento />
          </div>

          {/* ======================================
              MADRINA DE VELACIÓN
          ====================================== */}

          <motion.div
            variants={animacion}
            initial="oculto"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="
              flex flex-col
              items-center
              justify-center
              px-2 py-5
              sm:px-6
            "
          >

            {/* TÍTULO */}

            <h3
              className="
                xv-padres-serif
                mb-8
                text-[14px]
                font-semibold
                uppercase
                tracking-[0.22em]
                text-[#6482AC]
                sm:text-[18px]
              "
            >
              {madrina.titulo}
            </h3>

            {/* NOMBRE DE LA MADRINA */}

            <p
              className="
                xv-padres-script
                text-[39px]
                leading-tight
                text-[#36547C]
                sm:text-[48px]
                md:text-[52px]
              "
            >
              {madrina.nombre}
            </p>

          </motion.div>

        </div>

        {/* ======================================
            FRASE FINAL
        ====================================== */}

        <motion.div
          variants={animacion}
          initial="oculto"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mt-10 sm:mt-16"
        >

          {/* CORAZÓN DECORATIVO */}

          <div
            className="
              mb-7
              flex items-center
              justify-center
              gap-4
            "
          >
            <span
              className="
                h-px w-12
                bg-[#6482AC]/50
                sm:w-20
              "
            />

            <Heart
              size={22}
              strokeWidth={1.2}
              className="text-[#6482AC]"
            />

            <span
              className="
                h-px w-12
                bg-[#6482AC]/50
                sm:w-20
              "
            />
          </div>

          {/* AGRADECIMIENTO */}

          <p
            className="
              xv-padres-serif
              mx-auto
              max-w-lg
              text-[20px]
              font-medium
              leading-relaxed
              text-[#36547C]
              sm:text-[24px]
            "
          >
            {textos.fraseFinal}
          </p>

        </motion.div>

      </div>
    </section>
  );
};

export default Padres;
