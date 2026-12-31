
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Church,
  GlassWater,
  Crown,
  Music2,
  UtensilsCrossed,
} from "lucide-react";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY XV PLUMBAGO
// ==========================================

const textos = {
  nombre: "Karla Larissa",

  subtitulo: "Momentos de mis XV años",

  titulo: "Itinerario",

  descripcion:
    "Cada instante será parte de un sueño que me encantará compartir contigo. Acompáñame a disfrutar de los momentos más especiales de esta celebración.",

  fraseFinal:
    "¡Te espero para celebrar mis XV!",
};

// ==========================================
// HORARIOS DEL EVENTO
// ==========================================

const eventos = [
  {
    id: "misa",
    titulo: "Ceremonia religiosa",
    hora: "1:00 PM",
    icono: Church,
  },
  {
    id: "recepcion",
    titulo: "Recepción de invitados",
    hora: "7:00 PM – 8:00 PM",
    icono: GlassWater,
  },
  {
    id: "entrada",
    titulo: "Entrada de la quinceañera",
    hora: "8:00 PM",
    icono: Crown,
  },
  {
    id: "cena",
    titulo: "Cena",
    hora: "9:00 PM",
    icono: UtensilsCrossed,
  },
  {
    id: "vals",
    titulo: "Vals de XV años",
    hora: "9:30 PM",
    icono: Music2,
  },
];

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

const animacionEntrada = {
  oculto: {
    opacity: 0,
    y: 25,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const animacionContenedor = {
  oculto: {},

  visible: {
    transition: {
      staggerChildren: 0.15,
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
// DESTELLO DECORATIVO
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
// EVENTO INDIVIDUAL DEL ITINERARIO
// ==========================================

const EventoItinerario = ({
  titulo,
  hora,
  icono: Icono,
  ultimo,
}) => {
  return (
    <motion.li
      variants={animacionEntrada}
      className="
        relative
        flex
        items-start
        gap-5
        sm:gap-8
        md:gap-10
      "
    >

      {/* ======================================
          LÍNEA VERTICAL
      ====================================== */}

      {!ultimo && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            bottom-0 top-0
            left-[32px]
            w-px
            bg-[#F6F3EE]/50
            sm:left-[40px]
          "
        />
      )}

      {/* ======================================
          ICONO DEL EVENTO
      ====================================== */}

      <div
        className="
          relative z-10
          flex
          h-16 w-16
          shrink-0
          items-center
          justify-center
          rounded-full
          border border-[#F6F3EE]
          bg-[#F6F3EE]
          text-[#36547C]
          shadow-[0_5px_20px_rgba(20,40,65,0.15)]
          sm:h-20 sm:w-20
        "
      >

        {/* MARCO INTERIOR */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-[5px]
            rounded-full
            border border-[#6482AC]/50
          "
        />

        {/* ICONO */}

        <Icono
          size={30}
          strokeWidth={1.3}
          className="
            relative z-10
            sm:h-9 sm:w-9
          "
        />

      </div>

      {/* ======================================
          INFORMACIÓN DEL EVENTO
      ====================================== */}

      <div
        className={`
          min-w-0
          flex-1
          pt-1
          text-left
          sm:pt-2
          ${ultimo ? "pb-2" : "pb-12 sm:pb-14"}
        `}
      >

        {/* HORARIO */}

        <p
          className="
            xv-itinerario-serif
            text-[20px]
            font-semibold
            tracking-[0.08em]
            text-[#F6F3EE]
            sm:text-[25px]
          "
        >
          {hora}
        </p>

        {/* NOMBRE DEL EVENTO */}

        <h3
          className="
            xv-itinerario-serif
            mt-1
            text-[24px]
            font-medium
            leading-tight
            text-[#F6F3EE]
            sm:text-[30px]
            md:text-[32px]
          "
        >
          {titulo}
        </h3>

        {/* LÍNEA DECORATIVA */}

        <div
          aria-hidden="true"
          className="
            mt-4
            h-px w-12
            bg-[#F6F3EE]/35
            sm:w-16
          "
        />

      </div>

    </motion.li>
  );
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Itinerario = () => {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        px-7 py-20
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

        .xv-itinerario-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-itinerario-serif {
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
          DESTELLOS DECORATIVOS
      ====================================== */}

      <Destello
        className="
          left-[12%] top-[18%]
          w-3 opacity-40
          sm:w-4
        "
      />

      <Destello
        className="
          right-[10%] top-[32%]
          w-4 opacity-30
          sm:w-5
        "
      />

      <Destello
        className="
          left-[8%] bottom-[25%]
          w-3 opacity-25
        "
      />

      <Destello
        className="
          right-[15%] bottom-[12%]
          w-4 opacity-40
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
          variants={animacionEntrada}
          initial="oculto"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="text-center"
        >

          {/* CORONA */}

          <Crown
            size={46}
            strokeWidth={1.1}
            className="
              mx-auto mb-6
              text-[#F6F3EE]
              sm:h-14 sm:w-14
            "
          />

          {/* SUBTÍTULO */}

          <p
            className="
              xv-itinerario-serif
              mb-5
              text-[13px]
              font-semibold
              uppercase
              tracking-[0.25em]
              text-[#F6F3EE]/90
              sm:text-[17px]
            "
          >
            {textos.subtitulo}
          </p>

          {/* TÍTULO PRINCIPAL */}

          <h2
            className="
              xv-itinerario-script
              text-[60px]
              leading-tight
              text-[#F6F3EE]
              sm:text-[76px]
              md:text-[88px]
            "
            style={{
              textShadow:
                "0 3px 12px rgba(20,40,65,0.2)",
            }}
          >
            {textos.titulo}
          </h2>

          {/* ORNAMENTO */}

          <div className="my-6 sm:my-8">
            <Ornamento />
          </div>

          {/* DESCRIPCIÓN */}

          <p
            className="
              xv-itinerario-serif
              mx-auto
              max-w-xl
              text-[21px]
              font-medium
              leading-relaxed
              text-[#F6F3EE]
              sm:text-[25px]
            "
          >
            {textos.descripcion}
          </p>

        </motion.div>

        {/* ======================================
            LÍNEA DE TIEMPO
        ====================================== */}

        <motion.ol
          variants={animacionContenedor}
          initial="oculto"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="
            relative
            mx-auto
            mt-14
            max-w-[560px]
            list-none
            px-1
            sm:mt-20
            sm:px-6
          "
        >

          {eventos.map((evento, index) => (
            <EventoItinerario
              key={evento.id}
              {...evento}
              ultimo={
                index === eventos.length - 1
              }
            />
          ))}

        </motion.ol>

        {/* ======================================
            FRASE FINAL
        ====================================== */}

        <motion.div
          variants={animacionEntrada}
          initial="oculto"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="
            mt-12
            text-center
            sm:mt-16
          "
        >

          {/* ORNAMENTO */}

          <Ornamento />

          {/* FRASE */}

          <p
            className="
              xv-itinerario-serif
              mx-auto mt-8
              max-w-lg
              text-[23px]
              italic
              leading-relaxed
              text-[#F6F3EE]
              sm:text-[28px]
            "
          >
            {textos.fraseFinal}
          </p>

          {/* FIRMA */}

        </motion.div>

      </div>

    </section>
  );
};

export default Itinerario;
