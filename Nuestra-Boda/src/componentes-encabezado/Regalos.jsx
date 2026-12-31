
"use client";

import React from "react";
import { motion } from "framer-motion";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY XV PLUMBAGO
// ==========================================

const informacion = {
  nombre: "Karla Larissa",

  subtitulo: "Un detalle con cariño",

  titulo: "Mesa de regalos",

  tipoRegalo: "Obsequio en efectivo",

  descripcion:
    "El mejor regalo será contar con tu presencia en este día tan especial.",

  detalle:
    "Si deseas tener un detalle conmigo, durante la celebración encontrarás un cofre donde podrás depositar tu obsequio en efectivo.",

  fraseFinal:
    "Gracias por tu cariño y por ser parte de este sueño hecho realidad.",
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
        to-[#F6F3EE]/80
        sm:w-24
      "
    />

    <svg
      width="46"
      height="18"
      viewBox="0 0 46 18"
      fill="none"
      aria-hidden="true"
      className="text-[#F6F3EE]"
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
        to-[#F6F3EE]/80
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
      text-[#F6F3EE]
      opacity-70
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
// DESTELLOS DECORATIVOS
// ==========================================

const Destello = ({ className }) => (
  <svg
    viewBox="0 0 30 30"
    fill="none"
    aria-hidden="true"
    className={`
      pointer-events-none
      absolute
      text-[#F6F3EE]
      ${className}
    `}
  >
    <path
      d="
        M15 0
        Q15 15 30 15
        Q15 15 15 30
        Q15 15 0 15
        Q15 15 15 0
      "
      fill="currentColor"
    />
  </svg>
);

// ==========================================
// ILUSTRACIÓN DEL COFRE DE REGALOS
// ==========================================

const CofreRegalos = () => (
  <motion.svg
    viewBox="0 0 240 230"
    fill="none"
    role="img"
    aria-label="Cofre para obsequios en efectivo"
    className="
      mx-auto
      w-[190px]
      sm:w-[240px]
      md:w-[260px]
    "
    whileHover={{
      scale: 1.04,
    }}
    transition={{
      duration: 0.4,
    }}
  >

    {/* SOMBRA DEL COFRE */}

    <ellipse
      cx="120"
      cy="210"
      rx="87"
      ry="8"
      fill="#203C60"
      opacity="0.2"
    />

    {/* ======================================
        SOBRE DE REGALO
    ====================================== */}

    <motion.g
      initial={{
        y: 0,
      }}
      animate={{
        y: [0, -6, 0],
      }}
      transition={{
        duration: 3.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >

      <g transform="rotate(-12 120 60)">

        {/* CUERPO DEL SOBRE */}

        <rect
          x="76"
          y="20"
          width="88"
          height="60"
          rx="4"
          fill="#F6F3EE"
          stroke="#BCCDE2"
          strokeWidth="1.5"
        />

        {/* PLIEGUES */}

        <path
          d="M77 22 L120 56 L163 22"
          stroke="#6482AC"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        <path
          d="M77 79 L109 47"
          stroke="#6482AC"
          strokeWidth="1"
        />

        <path
          d="M163 79 L131 47"
          stroke="#6482AC"
          strokeWidth="1"
        />

        {/* SELLO DE CORAZÓN */}

        <circle
          cx="120"
          cy="53"
          r="10"
          fill="#6482AC"
        />

        <path
          d="
            M120 58
            C117 55 113 53 113 49
            C113 45 118 44 120 48
            C122 44 127 45 127 49
            C127 53 123 55 120 58
          "
          fill="#F6F3EE"
        />

      </g>

    </motion.g>

    {/* ======================================
        TAPA DEL COFRE
    ====================================== */}

    <path
      d="
        M32 122
        C32 91 52 75 80 75
        H160
        C188 75 208 91 208 122
        Z
      "
      fill="#6482AC"
      stroke="#F6F3EE"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />

    {/* DETALLE INTERIOR DE LA TAPA */}

    <path
      d="
        M41 117
        C43 94 57 83 81 83
        H159
        C183 83 197 94 199 117
      "
      stroke="#BCCDE2"
      strokeWidth="1"
      opacity="0.8"
    />

    {/* RANURA PARA LOS SOBRES */}

    <rect
      x="91"
      y="88"
      width="58"
      height="5"
      rx="2.5"
      fill="#36547C"
      stroke="#F6F3EE"
      strokeWidth="0.8"
    />

    {/* ======================================
        CUERPO DEL COFRE
    ====================================== */}

    <rect
      x="32"
      y="122"
      width="176"
      height="81"
      rx="5"
      fill="#36547C"
      stroke="#F6F3EE"
      strokeWidth="1.7"
    />

    {/* MARCO INTERIOR */}

    <rect
      x="40"
      y="130"
      width="160"
      height="65"
      rx="3"
      stroke="#BCCDE2"
      strokeWidth="1"
      opacity="0.7"
    />

    {/* BANDAS DECORATIVAS */}

    <path
      d="M58 81 V203"
      stroke="#F6F3EE"
      strokeWidth="2"
    />

    <path
      d="M66 78 V203"
      stroke="#BCCDE2"
      strokeWidth="0.8"
    />

    <path
      d="M182 81 V203"
      stroke="#F6F3EE"
      strokeWidth="2"
    />

    <path
      d="M174 78 V203"
      stroke="#BCCDE2"
      strokeWidth="0.8"
    />

    {/* LÍNEA HORIZONTAL */}

    <path
      d="M32 122 H208"
      stroke="#F6F3EE"
      strokeWidth="2"
    />

    {/* ======================================
        CERRADURA DEL COFRE
    ====================================== */}

    <rect
      x="107"
      y="114"
      width="26"
      height="34"
      rx="5"
      fill="#F6F3EE"
      stroke="#BCCDE2"
      strokeWidth="1"
    />

    <rect
      x="111"
      y="118"
      width="18"
      height="26"
      rx="3"
      stroke="#6482AC"
      strokeWidth="0.8"
    />

    <circle
      cx="120"
      cy="127"
      r="3.5"
      fill="#36547C"
    />

    <path
      d="M120 130 V137"
      stroke="#36547C"
      strokeWidth="2.5"
      strokeLinecap="round"
    />

    {/* ORNAMENTO FRONTAL */}

    <g
      stroke="#BCCDE2"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M120 161 L126 168 L120 175 L114 168 Z" />

      <path
        d="M114 168 C99 154 88 169 114 168"
      />

      <path
        d="M126 168 C141 154 152 169 126 168"
      />

      <path d="M86 168 H76" />

      <path d="M154 168 H164" />
    </g>

    {/* ======================================
        DESTELLOS ALREDEDOR DEL COFRE
    ====================================== */}

    <motion.g
      animate={{
        opacity: [0.3, 1, 0.3],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      fill="#F6F3EE"
    >
      <path
        d="
          M28 43
          Q28 54 39 54
          Q28 54 28 65
          Q28 54 17 54
          Q28 54 28 43
        "
      />

      <path
        d="
          M207 25
          Q207 34 216 34
          Q207 34 207 43
          Q207 34 198 34
          Q207 34 207 25
        "
      />

      <path
        d="
          M221 86
          Q221 92 227 92
          Q221 92 221 98
          Q221 92 215 92
          Q221 92 221 86
        "
      />

      <circle
        cx="51"
        cy="27"
        r="2"
      />

      <circle
        cx="191"
        cy="57"
        r="1.5"
      />

    </motion.g>

  </motion.svg>
);

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Regalos = () => {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        px-7 py-20
        text-center
        text-[#F6F3EE]
        sm:px-12
        sm:py-28
        md:py-32
      "
      style={{
        background: `linear-gradient(
          145deg,
          ${COLORES.azulProfundo} 0%,
          ${COLORES.plumbago} 52%,
          ${COLORES.azulProfundo} 100%
        )`,
      }}
    >

      {/* ======================================
          TIPOGRAFÍAS
      ====================================== */}

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:wght@400;500;600&display=swap");

        .xv-regalos-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-regalos-serif {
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
          border border-[#F6F3EE]/30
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
          DESTELLOS DEL FONDO
      ====================================== */}

      <Destello
        className="
          left-[12%] top-[20%]
          w-3 opacity-40
          sm:w-4
        "
      />

      <Destello
        className="
          right-[10%] top-[35%]
          w-4 opacity-30
          sm:w-5
        "
      />

      <Destello
        className="
          left-[10%] bottom-[25%]
          w-3 opacity-25
        "
      />

      <Destello
        className="
          right-[14%] bottom-[14%]
          w-4 opacity-40
        "
      />

      {/* ======================================
          CONTENIDO PRINCIPAL
      ====================================== */}

      <div className="relative z-10 mx-auto max-w-4xl">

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
              xv-regalos-serif
              mb-5
              text-[13px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#F6F3EE]/90
              sm:text-[17px]
            "
          >
            {informacion.subtitulo}
          </p>

          {/* TÍTULO PRINCIPAL */}

          <h2
            className="
              xv-regalos-script
              text-[53px]
              leading-tight
              text-[#F6F3EE]
              sm:text-[70px]
              md:text-[84px]
            "
            style={{
              textShadow:
                "0 3px 12px rgba(20,40,65,0.2)",
            }}
          >
            {informacion.titulo}
          </h2>

          {/* ORNAMENTO */}

          <div className="my-6 sm:my-8">
            <Ornamento />
          </div>

        </motion.div>

        {/* ======================================
            ILUSTRACIÓN DEL COFRE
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

          <CofreRegalos />

        </motion.div>

        {/* ======================================
            OPCIÓN DE REGALO
        ====================================== */}

        <motion.div
          variants={animacion}
          initial="oculto"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mt-6 sm:mt-8"
        >

          {/* OBSEQUIO EN EFECTIVO */}

          <h3
            className="
              xv-regalos-serif
              text-[29px]
              font-semibold
              leading-tight
              tracking-wide
              text-[#F6F3EE]
              sm:text-[38px]
              md:text-[44px]
            "
          >
            {informacion.tipoRegalo}
          </h3>

          {/* LÍNEA DECORATIVA */}

          <div
            aria-hidden="true"
            className="
              mx-auto mt-5
              h-px w-20
              bg-[#F6F3EE]/50
              sm:w-28
            "
          />

          {/* MENSAJE PRINCIPAL */}

          <p
            className="
              xv-regalos-serif
              mx-auto mt-7
              max-w-xl
              text-[22px]
              font-medium
              leading-relaxed
              text-[#F6F3EE]
              sm:text-[27px]
            "
          >
            {informacion.descripcion}
          </p>

          {/* INFORMACIÓN DEL COFRE */}

          <p
            className="
              xv-regalos-serif
              mx-auto mt-6
              max-w-xl
              text-[21px]
              font-medium
              leading-relaxed
              text-[#F6F3EE]
              sm:text-[25px]
            "
          >
            Si deseas tener un detalle conmigo,
            durante la celebración encontrarás
            un{" "}

            <strong className="font-semibold">
              cofre
            </strong>

            {" "}donde podrás depositar tu{" "}

            <strong className="font-semibold">
              obsequio en efectivo.
            </strong>
          </p>

        </motion.div>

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
          className="mt-10 sm:mt-14"
        >

          {/* ORNAMENTO */}

          <Ornamento />

          {/* AGRADECIMIENTO */}

          <p
            className="
              xv-regalos-serif
              mx-auto mt-8
              max-w-lg
              text-[22px]
              italic
              leading-relaxed
              text-[#F6F3EE]
              sm:text-[26px]
            "
          >
            {informacion.fraseFinal}
          </p>

  

        </motion.div>

      </div>

    </section>
  );
};

export default Regalos;
