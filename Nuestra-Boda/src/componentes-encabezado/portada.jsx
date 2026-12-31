
"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock } from "lucide-react";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY XV PLUMBAGO
// ==========================================

const NOMBRE = "Karla Larissa";
const FECHA = "30 · Enero · 2027";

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
// CORONA DECORATIVA
// ==========================================

const Corona = () => (
  <svg
    viewBox="0 0 300 145"
    fill="none"
    aria-hidden="true"
    className="
      mx-auto
      w-[180px]
      text-[#F6F3EE]
      sm:w-[220px]
      md:w-[260px]
    "
  >
    <g
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* BASE DE LA CORONA */}

      <path d="M20 132 Q150 66 280 132" />
      <path d="M25 123 Q150 57 275 123" />

      {/* CENTRO */}

      <path d="
        M150 101
        C133 79 106 49 121 31
        C132 17 148 30 150 46
        C152 30 168 17 179 31
        C194 49 167 79 150 101
      " />

      <path d="
        M150 5
        C137 18 139 27 150 36
        C161 27 163 18 150 5
      " fill="currentColor" />

      <path d="M150 43 L150 80" />

      <path d="
        M150 78
        L160 92
        L150 106
        L140 92 Z
      " />

      {/* LADO IZQUIERDO */}

      <path d="
        M137 100
        C100 83 72 53 86 42
        C101 29 121 64 113 84
      " />

      <path d="
        M105 108
        C70 94 40 65 53 57
        C66 47 91 76 85 95
      " />

      <path d="
        M74 116
        C46 107 22 88 32 80
        C44 72 64 94 59 107
      " />

      <path d="
        M45 124
        C20 119 10 104 20 100
        C30 95 41 110 36 117
      " />

      {/* LADO DERECHO */}

      <path d="
        M163 100
        C200 83 228 53 214 42
        C199 29 179 64 187 84
      " />

      <path d="
        M195 108
        C230 94 260 65 247 57
        C234 47 209 76 215 95
      " />

      <path d="
        M226 116
        C254 107 278 88 268 80
        C256 72 236 94 241 107
      " />

      <path d="
        M255 124
        C280 119 290 104 280 100
        C270 95 259 110 264 117
      " />
    </g>

    {/* PEDRERÍA */}

    {[
      [150, 58],
      [150, 70],
      [128, 39],
      [172, 39],
      [94, 49],
      [206, 49],
      [61, 64],
      [239, 64],
      [39, 87],
      [261, 87],
      [100, 102],
      [200, 102],
    ].map(([x, y], index) => (
      <circle
        key={index}
        cx={x}
        cy={y}
        r="2.5"
        fill="currentColor"
      />
    ))}
  </svg>
);

// ==========================================
// ORNAMENTO DECORATIVO
// ==========================================

const Ornamento = () => (
  <div
    className="
      mx-auto flex
      w-full max-w-[300px]
      items-center justify-center
      gap-1
      sm:max-w-[400px]
    "
  >
    <span
      className="
        h-px flex-1
        bg-gradient-to-r
        from-transparent
        to-[#F6F3EE]
      "
    />

    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 2 L18 10 L10 18 L2 10 Z"
        stroke="#F6F3EE"
        strokeWidth="1.4"
      />
    </svg>

    <span
      className="
        h-px flex-1
        bg-gradient-to-l
        from-transparent
        to-[#F6F3EE]
      "
    />
  </div>
);

// ==========================================
// DESTELLOS DECORATIVOS
// ==========================================

const Destello = ({ className }) => (
  <svg
    viewBox="0 0 40 40"
    fill="#F6F3EE"
    aria-hidden="true"
    className={className}
  >
    <path d="
      M20 0
      Q21 19 40 20
      Q21 21 20 40
      Q19 21 0 20
      Q19 19 20 0
    " />
  </svg>
);

// ==========================================
// MOÑO DECORATIVO
// ==========================================

const Mono = () => (
  <svg
    viewBox="0 0 600 190"
    fill="none"
    aria-hidden="true"
    className="
      mx-auto
      w-full
      max-w-[650px]
      overflow-visible
    "
  >
    <defs>
      <linearGradient
        id="portada-liston"
        x1="0"
        y1="0"
        x2="0.7"
        y2="1"
      >
        <stop offset="0%" stopColor="#DCE7F5" />
        <stop offset="30%" stopColor="#9EB6D6" />
        <stop offset="65%" stopColor="#6482AC" />
        <stop offset="100%" stopColor="#36547C" />
      </linearGradient>

      <linearGradient
        id="portada-mono"
        x1="0"
        y1="0"
        x2="1"
        y2="1"
      >
        <stop offset="0%" stopColor="#BCCDE2" />
        <stop offset="45%" stopColor="#6482AC" />
        <stop offset="100%" stopColor="#36547C" />
      </linearGradient>
    </defs>

    {/* LISTONES LATERALES */}

    <path
      d="
        M300 64
        C190 14 125 115 -10 66
        L-10 91
        C120 145 205 45 300 85 Z
      "
      fill="url(#portada-liston)"
      stroke="#BCCDE2"
      strokeWidth="0.7"
    />

    <path
      d="
        M300 64
        C410 14 475 115 610 66
        L610 91
        C480 145 395 45 300 85 Z
      "
      fill="url(#portada-liston)"
      stroke="#BCCDE2"
      strokeWidth="0.7"
    />

    {/* CAÍDAS DEL MOÑO */}

    <path
      d="
        M290 70
        C260 105 215 132 165 155
        L202 153
        L193 181
        C246 159 282 118 305 79 Z
      "
      fill="url(#portada-liston)"
      stroke="#BCCDE2"
      strokeWidth="0.8"
    />

    <path
      d="
        M310 70
        C340 105 385 132 435 155
        L398 153
        L407 181
        C354 159 318 118 295 79 Z
      "
      fill="url(#portada-liston)"
      stroke="#BCCDE2"
      strokeWidth="0.8"
    />

    {/* LAZO IZQUIERDO */}

    <path
      d="
        M296 65
        C250 13 185 -3 174 31
        C154 83 224 109 296 80 Z
      "
      fill="url(#portada-mono)"
      stroke="#BCCDE2"
      strokeWidth="1"
    />

    {/* LAZO DERECHO */}

    <path
      d="
        M304 65
        C350 13 415 -3 426 31
        C446 83 376 109 304 80 Z
      "
      fill="url(#portada-mono)"
      stroke="#BCCDE2"
      strokeWidth="1"
    />

    {/* PLIEGUES */}

    <path
      d="M290 72 Q225 43 178 36"
      stroke="#DCE7F5"
      strokeWidth="1.5"
      opacity="0.6"
    />

    <path
      d="M310 72 Q375 43 422 36"
      stroke="#DCE7F5"
      strokeWidth="1.5"
      opacity="0.6"
    />

    {/* NUDO CENTRAL */}

    <rect
      x="285"
      y="56"
      width="30"
      height="36"
      rx="9"
      fill="url(#portada-liston)"
      stroke="#BCCDE2"
      strokeWidth="1"
    />
  </svg>
);

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Portada() {
  return (
    <section
      className="
        relative
        flex w-full
        min-h-[100svh]
        items-center
        justify-center
        overflow-hidden
        px-6 py-16
        text-center
        text-[#F6F3EE]
        sm:px-12
        sm:py-20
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

        .xv-portada-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-portada-serif {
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
          border border-[#F6F3EE]/70
          sm:inset-6
          md:inset-8
        "
      />

      {/* ======================================
          DESTELLOS
      ====================================== */}

      <div
        className="
          pointer-events-none
          absolute inset-0
        "
      >
        <Destello
          className="
            absolute left-[12%] top-[19%]
            w-7 opacity-90
            sm:w-10
          "
        />

        <Destello
          className="
            absolute left-[21%] top-[28%]
            w-3 opacity-70
            sm:w-5
          "
        />

        <Destello
          className="
            absolute right-[14%] top-[20%]
            w-5 opacity-80
            sm:w-8
          "
        />

        <Destello
          className="
            absolute right-[9%] top-[30%]
            w-8 opacity-90
            sm:w-11
          "
        />
      </div>

      {/* ======================================
          CONTENIDO PRINCIPAL
      ====================================== */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        className="
          relative z-10
          mx-auto
          flex w-full
          max-w-6xl
          flex-col
          items-center
          justify-center
        "
      >

        {/* CORONA */}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.2,
            delay: 0.2,
          }}
          className="
            mb-6
            drop-shadow-[0_5px_12px_rgba(20,40,65,0.3)]
            sm:mb-8
          "
        >
          <Corona />
        </motion.div>

        {/* MIS XV AÑOS */}

        <p
          className="
            xv-portada-serif
            text-[19px]
            font-medium
            uppercase
            tracking-[0.32em]
            text-[#F6F3EE]
            sm:text-[25px]
            md:text-[30px]
          "
        >
          Mis XV Años
        </p>

        {/* ORNAMENTO SUPERIOR */}

        <div className="my-5 w-full sm:my-7">
          <Ornamento />
        </div>

        {/* NOMBRE DE LA QUINCEAÑERA */}

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.1,
            delay: 0.4,
          }}
          className="
            xv-portada-script
            w-full
            text-[clamp(3.2rem,12vw,9rem)]
            font-normal
            leading-[1.2]
            text-[#F6F3EE]
          "
          style={{
            textShadow:
              "0 5px 15px rgba(20,40,65,0.35)",
          }}
        >
          {NOMBRE}
        </motion.h1>

        {/* ORNAMENTO INFERIOR */}

        <div className="my-5 w-full sm:my-7">
          <Ornamento />
        </div>

        {/* ======================================
            FECHA DEL EVENTO
        ====================================== */}

        <div
          className="
            flex items-center
            justify-center
            gap-3
            text-[#F6F3EE]
          "
        >
          <CalendarDays
            size={23}
            strokeWidth={1.4}
            className="shrink-0"
          />

          <p
            className="
              xv-portada-serif
              text-[17px]
              font-medium
              uppercase
              tracking-[0.16em]
              sm:text-[24px]
              md:text-[28px]
            "
          >
            {FECHA}
          </p>
        </div>



        {/* ======================================
            MOÑO INFERIOR
        ====================================== */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.6,
          }}
          className="
            mt-10
            w-[calc(100%+48px)]
            drop-shadow-[0_8px_12px_rgba(20,40,65,0.25)]
            sm:mt-12
            sm:w-full
          "
        >
          <Mono />
        </motion.div>

      </motion.div>
    </section>
  );
}
