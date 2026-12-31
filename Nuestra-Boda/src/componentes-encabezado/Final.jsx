import React from "react";
import { motion } from "framer-motion";

// ==========================================
// WEDLY - KARLA LARISSA
// XV AÑOS
// ==========================================

const informacion = {
  nombre: "Karla Larissa",
  iniciales: "KL",
  fecha: "30 · Enero · 2027",
  subtitulo: "Mis XV años",
  frase:
    "Gracias por ser parte de este sueño y de un momento tan especial en mi vida.",
};

const COLORES = {
  azulProfundo: "#36547C",
  plumbago: "#6482AC",
  azulClaro: "#BCCDE2",
  marfil: "#F6F3EE",
};

// ==========================================
// ANIMACIONES
// ==========================================

const contenedor = {
  oculto: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const elemento = {
  oculto: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ==========================================
// CORONA DECORATIVA
// ==========================================

function Corona() {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      aria-hidden="true"
      className="
        mx-auto
        h-[85px] w-[110px]
        sm:h-[110px] sm:w-[140px]
      "
    >
      <g
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="
            M15 27
            L37 43
            L60 13
            L83 43
            L105 27
            L94 67
            H26
            Z
          "
        />

        <path d="M26 75 H94" />

        <path
          d="
            M28 58
            Q44 49 60 58
            Q76 49 92 58
          "
        />

        <circle cx="15" cy="21" r="4" />

        <circle cx="60" cy="7" r="4" />

        <circle cx="105" cy="21" r="4" />

        <path
          d="
            M60 37
            L65 44
            L60 51
            L55 44
            Z
          "
        />

        <circle cx="40" cy="53" r="2" />

        <circle cx="80" cy="53" r="2" />
      </g>
    </svg>
  );
}

// ==========================================
// ORNAMENTO CENTRAL
// ==========================================

function Ornamento() {
  return (
    <div
      aria-hidden="true"
      className="
        flex w-full
        items-center justify-center
        gap-3
      "
    >
      <span
        className="
          h-px w-16 sm:w-24
          bg-gradient-to-r
          from-transparent
          to-[#F6F3EE]/80
        "
      />

      <svg
        width="46"
        height="18"
        viewBox="0 0 46 18"
        fill="none"
      >
        <path
          d="
            M23 3 L29 9 L23 15 L17 9 Z

            M17 9
            C10 1 3 4 6 9
            S13 12 17 9

            M29 9
            C36 1 43 4 40 9
            S33 12 29 9
          "
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <span
        className="
          h-px w-16 sm:w-24
          bg-gradient-to-l
          from-transparent
          to-[#F6F3EE]/80
        "
      />
    </div>
  );
}

// ==========================================
// ESQUINAS DECORATIVAS
// ==========================================

function Esquina({ className }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={`
        pointer-events-none
        absolute
        w-[75px] sm:w-[110px]
        md:w-[140px]
        opacity-75
        ${className}
      `}
    >
      <g
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      >
        <path d="M2 98 V2 H98" />

        <path d="M2 65 C38 65 65 38 65 2" />

        <path d="M2 40 C25 48 48 25 40 2" />

        <path d="M2 22 C15 28 28 15 22 2" />

        <path d="M7 7 C37 0 40 40 7 7" />

        <path d="M13 56 C35 51 51 35 56 13" />
      </g>
    </svg>
  );
}

// ==========================================
// DESTELLOS DECORATIVOS
// ==========================================

function Destello({
  className,
  delay = 0,
}) {
  return (
    <motion.svg
      viewBox="0 0 30 30"
      fill="currentColor"
      aria-hidden="true"
      initial={{ opacity: 0.25 }}
      animate={{
        opacity: [0.25, 0.85, 0.25],
        scale: [0.85, 1.1, 0.85],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`
        pointer-events-none
        absolute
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
      />
    </motion.svg>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const FinalBoda = () => {
  return (
    <section
      id="final"
      className="
        relative
        flex
        w-full
        min-h-[100svh]
        items-center
        justify-center
        overflow-hidden
        px-8 py-24
        sm:px-14 sm:py-28
        text-center
      "
      style={{
        color: COLORES.marfil,
        background: `
          linear-gradient(
            145deg,
            ${COLORES.azulProfundo} 0%,
            ${COLORES.plumbago} 52%,
            ${COLORES.azulProfundo} 100%
          )
        `,
      }}
    >
      {/* TIPOGRAFÍAS */}

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:wght@400;500;600&display=swap");

        .xv-final-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-final-serif {
          font-family: "Cormorant Garamond", Georgia, serif;
        }
      `}</style>

      {/* MARCO EXTERIOR */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-4 sm:inset-6 md:inset-8
          border
          border-[#F6F3EE]/50
        "
      />

      {/* MARCO INTERIOR */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-[21px]
          sm:inset-[31px]
          md:inset-[39px]
          border
          border-[#F6F3EE]/15
        "
      />

      {/* ESQUINAS */}

      <Esquina
        className="
          top-5 left-5
          sm:top-7 sm:left-7
          md:top-9 md:left-9
        "
      />

      <Esquina
        className="
          top-5 right-5
          sm:top-7 sm:right-7
          md:top-9 md:right-9
          -scale-x-100
        "
      />

      <Esquina
        className="
          bottom-5 left-5
          sm:bottom-7 sm:left-7
          md:bottom-9 md:left-9
          -scale-y-100
        "
      />

      <Esquina
        className="
          bottom-5 right-5
          sm:bottom-7 sm:right-7
          md:bottom-9 md:right-9
          rotate-180
        "
      />

      {/* DESTELLOS */}

      <Destello
        className="left-[13%] top-[27%] w-3 sm:w-5"
        delay={0}
      />

      <Destello
        className="right-[15%] top-[20%] w-2 sm:w-4"
        delay={1}
      />

      <Destello
        className="right-[12%] top-[46%] w-4 sm:w-6"
        delay={2}
      />

      <Destello
        className="left-[17%] bottom-[28%] w-3 sm:w-4"
        delay={1.5}
      />

      <Destello
        className="right-[19%] bottom-[17%] w-2 sm:w-3"
        delay={2.5}
      />

      {/* CONTENIDO PRINCIPAL */}

      <motion.div
        variants={contenedor}
        initial="oculto"
        whileInView="visible"
        viewport={{ once: true }}
        className="
          relative z-10
          mx-auto
          flex w-full max-w-3xl
          flex-col
          items-center
          justify-center
        "
      >
        {/* CORONA */}

        <motion.div variants={elemento}>
          <Corona />
        </motion.div>

        {/* SUBTÍTULO */}

        <motion.p
          variants={elemento}
          className="
            xv-final-serif
            mt-5
            text-sm sm:text-lg
            uppercase
            tracking-[0.4em]
          "
        >
          {informacion.subtitulo}
        </motion.p>

        {/* MONOGRAMA */}

        <motion.div
          variants={elemento}
          className="
            relative
            mt-6 sm:mt-8
          "
        >
          <h2
            className="
              xv-final-script
              pr-4
              text-[130px]
              sm:text-[175px]
              md:text-[210px]
              font-normal
              leading-[1.05]
              tracking-[-0.08em]
              drop-shadow-[0_3px_12px_rgba(0,0,0,0.12)]
            "
          >
            {informacion.iniciales}
          </h2>
        </motion.div>

        {/* ORNAMENTO */}

        <motion.div
          variants={elemento}
          className="my-5 sm:my-7 w-full"
        >
          <Ornamento />
        </motion.div>

        {/* NOMBRE */}

        <motion.h3
          variants={elemento}
          className="
            xv-final-script
            text-[clamp(3rem,10vw,6.5rem)]
            font-normal
            leading-tight
          "
        >
          {informacion.nombre}
        </motion.h3>

        {/* FECHA */}

        <motion.p
          variants={elemento}
          className="
            xv-final-serif
            mt-4
            text-base sm:text-xl
            uppercase
            tracking-[0.22em]
          "
        >
          {informacion.fecha}
        </motion.p>

        {/* FRASE FINAL */}

        <motion.p
          variants={elemento}
          className="
            xv-final-serif
            mt-9 sm:mt-12
            max-w-[430px]
            text-xl sm:text-2xl
            font-normal
            leading-relaxed
          "
        >
          {informacion.frase}
        </motion.p>

        {/* ADORNO INFERIOR */}

        <motion.div
          variants={elemento}
          className="mt-8"
          aria-hidden="true"
        >
          <svg
            width="65"
            height="25"
            viewBox="0 0 65 25"
            fill="none"
          >
            <path
              d="
                M32.5 21
                C25 15 20 11 23 6
                C26 1 32.5 5 32.5 9
                C32.5 5 39 1 42 6
                C45 11 40 15 32.5 21
              "
              stroke="currentColor"
              strokeWidth="1"
            />

            <path
              d="M0 12.5 H15 M50 12.5 H65"
              stroke="currentColor"
              strokeOpacity="0.65"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FinalBoda;