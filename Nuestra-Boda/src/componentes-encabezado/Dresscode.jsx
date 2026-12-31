
"use client";

import React from "react";
import { motion } from "framer-motion";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY XV PLUMBAGO
// ==========================================

const textos = {
  nombre: "Karla Larissa",

  subtitulo: "Una celebración especial",

  titulo: "Código de vestimenta",

  vestimenta: "Formal",

  descripcion:
    "Me encantará compartir contigo este día tan especial. Te invito a lucir un atuendo formal que acompañe la elegancia de esta celebración.",

  restriccion:
    "Con mucho cariño, te pido reservar el color azul en todas sus tonalidades exclusivamente para la quinceañera.",

  fraseFinal:
    "Gracias por tu comprensión.",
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

// TONALIDADES RESERVADAS

const coloresReservados = [
  "#BCCDE2",
  "#87CEEB",
  "#6482AC",
  "#36547C",
  "#152D50",
];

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
        d="M2 65 C38 65 65 38 65 2"
      />

      <path
        d="M2 40 C25 48 48 25 40 2"
      />

      <path
        d="M2 22 C15 28 28 15 22 2"
      />

      <path
        d="M7 7 C37 0 40 40 7 7"
      />

      <path
        d="M13 56 C35 51 51 35 56 13"
        opacity="0.5"
      />

      <path
        d="M8 80 L12 85 L8 90 L4 85 Z"
      />

      <path
        d="M80 8 L85 12 L90 8 L85 4 Z"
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
// ILUSTRACIÓN DE TRAJE FORMAL
// ==========================================

const Traje = () => (
  <svg
    viewBox="0 0 120 160"
    fill="none"
    aria-hidden="true"
    className="
      h-[135px] w-[100px]
      text-[#36547C]
      sm:h-[185px] sm:w-[140px]
    "
  >
    <g
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >

      {/* SACO */}

      <path
        d="
          M42 12
          L26 19
          L13 31
          L5 133
          L23 136
          L32 57
          L32 143
          L88 143
          L88 57
          L97 136
          L115 133
          L107 31
          L94 19
          L78 12
        "
      />

      {/* CUELLO */}

      <path
        d="
          M42 12
          L60 24
          L78 12
          L85 32
          L60 78
          L35 32 Z
        "
      />

      {/* SOLAPAS */}

      <path
        d="M42 12 L45 43 L60 78"
      />

      <path
        d="M78 12 L75 43 L60 78"
      />

      {/* CORBATA */}

      <path
        d="
          M55 25
          L65 25
          L63 34
          L57 34 Z
        "
        fill="currentColor"
      />

      <path
        d="
          M57 34
          L63 34
          L66 58
          L60 69
          L54 58 Z
        "
        fill="currentColor"
      />

      {/* LÍNEA CENTRAL */}

      <path d="M60 78 V143" />

      {/* BOLSILLOS */}

      <path d="M39 104 H52 V109 H39 Z" />

      <path d="M68 104 H81 V109 H68 Z" />

      <path d="M70 62 H82" />

      {/* BOTONES */}

      <circle
        cx="65"
        cy="88"
        r="1.8"
        fill="currentColor"
      />

      <circle
        cx="65"
        cy="99"
        r="1.8"
        fill="currentColor"
      />

      {/* PUÑOS */}

      <path d="M7 125 L24 128" />

      <path d="M96 128 L113 125" />

    </g>
  </svg>
);

// ==========================================
// ILUSTRACIÓN DE VESTIDO FORMAL
// ==========================================

const Vestido = () => (
  <svg
    viewBox="0 0 120 160"
    fill="none"
    aria-hidden="true"
    className="
      h-[135px] w-[100px]
      text-[#36547C]
      sm:h-[185px] sm:w-[140px]
    "
  >
    <g
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >

      {/* SILUETA DEL VESTIDO */}

      <path
        d="
          M30 12
          L43 12
          Q48 28 60 31
          Q72 28 77 12
          L90 12
          L79 43
          Q72 56 74 65
          Q88 105 113 143
          Q60 156 7 143
          Q32 105 46 65
          Q48 56 41 43 Z
        "
      />

      {/* ESCOTE */}

      <path
        d="
          M43 12
          Q48 28 60 31
          Q72 28 77 12
        "
      />

      {/* CINTURA */}

      <path d="M46 65 Q60 70 74 65" />

      <path d="M44 72 Q60 77 76 72" />

      {/* PLIEGUES */}

      <path
        d="M50 75 Q40 115 29 147"
      />

      <path
        d="M56 76 Q51 117 49 150"
      />

      <path
        d="M64 76 Q69 117 71 150"
      />

      <path
        d="M70 75 Q80 115 91 147"
      />

      {/* DETALLES DEL CORPIÑO */}

      <path
        d="M45 35 Q56 45 56 65"
      />

      <path
        d="M75 35 Q64 45 64 65"
      />

      {/* DETALLE CENTRAL */}

      <path
        d="M60 64 L64 69 L60 74 L56 69 Z"
        fill="#F6F3EE"
      />

    </g>
  </svg>
);

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Vestimenta = () => {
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

        .xv-vestimenta-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-vestimenta-serif {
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

          {/* SUBTÍTULO */}

          <p
            className="
              xv-vestimenta-serif
              mb-5
              text-[13px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#6482AC]
              sm:text-[17px]
            "
          >
            {textos.subtitulo}
          </p>

          {/* TÍTULO PRINCIPAL */}

          <h2
            className="
              xv-vestimenta-script
              text-[44px]
              leading-tight
              text-[#36547C]
              sm:text-[62px]
              md:text-[76px]
            "
          >
            {textos.titulo}
          </h2>

          {/* ORNAMENTO */}

          <div className="my-6 sm:my-8">
            <Ornamento />
          </div>

        </motion.div>

        {/* ======================================
            ILUSTRACIONES DE VESTIMENTA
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
            mx-auto
            flex
            items-center
            justify-center
            gap-8
            sm:gap-14
          "
        >

          {/* TRAJE */}

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <Traje />
          </motion.div>

          {/* DIVISOR VERTICAL */}

          <div
            aria-hidden="true"
            className="
              h-24 w-px
              bg-[#6482AC]/35
              sm:h-32
            "
          />

          {/* VESTIDO */}

          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <Vestido />
          </motion.div>

        </motion.div>

        {/* ======================================
            CÓDIGO DE VESTIMENTA
        ====================================== */}

        <motion.div
          variants={animacion}
          initial="oculto"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mt-8 sm:mt-10"
        >

          {/* FORMAL */}

          <h3
            className="
              xv-vestimenta-serif
              text-[35px]
              font-semibold
              uppercase
              tracking-[0.2em]
              text-[#36547C]
              sm:text-[46px]
              md:text-[52px]
            "
          >
            {textos.vestimenta}
          </h3>

          {/* DESCRIPCIÓN */}

          <p
            className="
              xv-vestimenta-serif
              mx-auto mt-6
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
            DIVISOR CENTRAL
        ====================================== */}

        <div className="my-10 sm:my-12">
          <Ornamento />
        </div>

        {/* ======================================
            COLORES RESERVADOS
        ====================================== */}

        <motion.div
          variants={animacion}
          initial="oculto"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mx-auto max-w-xl"
        >

          {/* CÍRCULOS DE COLORES */}

          <div
            className="
              flex flex-wrap
              items-center
              justify-center
              gap-3
              sm:gap-5
            "
            aria-label="Ejemplos de tonalidades de azul reservadas"
          >

            {coloresReservados.map((color) => (

              <motion.div
                key={color}
                whileHover={{
                  scale: 1.08,
                  y: -3,
                }}
                className="
                  relative
                  h-11 w-11
                  overflow-hidden
                  rounded-full
                  border border-[#36547C]/20
                  shadow-sm
                  sm:h-14 sm:w-14
                "
                style={{
                  backgroundColor: color,
                }}
              >

                {/* LÍNEA DE RESTRICCIÓN */}

                <span
                  aria-hidden="true"
                  className="
                    absolute
                    left-1/2 top-1/2
                    h-[3px] w-[120%]
                    -translate-x-1/2
                    -translate-y-1/2
                    -rotate-45
                    rounded-full
                    bg-[#F6F3EE]
                    shadow-[0_1px_3px_rgba(0,0,0,0.35)]
                  "
                />

              </motion.div>

            ))}

          </div>

          {/* TÍTULO DE RESTRICCIÓN */}

          <h4
            className="
              xv-vestimenta-serif
              mt-8
              text-[16px]
              font-semibold
              uppercase
              tracking-[0.22em]
              text-[#36547C]
              sm:text-[20px]
            "
          >
            Color reservado
          </h4>

          {/* DESCRIPCIÓN DE RESTRICCIÓN */}

          <p
            className="
              xv-vestimenta-serif
              mx-auto mt-5
              max-w-lg
              text-[21px]
              font-medium
              leading-relaxed
              text-[#36547C]
              sm:text-[25px]
            "
          >
            Con mucho cariño, te pido reservar el{" "}

            <strong className="font-semibold">
              color azul en todas sus tonalidades
            </strong>

            {" "}exclusivamente para la quinceañera.
          </p>

          {/* AGRADECIMIENTO */}

          <p
            className="
              xv-vestimenta-serif
              mt-6
              text-[20px]
              italic
              text-[#36547C]
              sm:text-[23px]
            "
          >
            {textos.fraseFinal}
          </p>

        </motion.div>

        {/* ======================================
            FIRMA DE LA QUINCEAÑERA
        ====================================== */}

        <motion.div
          variants={animacion}
          initial="oculto"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mt-10 sm:mt-14"
        >

          <Ornamento />


        </motion.div>

      </div>

    </section>
  );
};

export default Vestimenta;
