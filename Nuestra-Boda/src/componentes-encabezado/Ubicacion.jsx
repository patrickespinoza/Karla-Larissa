
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Navigation,
  Church,
  Music,
} from "lucide-react";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY XV PLUMBAGO
// ==========================================

const FECHA = "30 · Enero · 2027";

const eventos = [
  {
    id: "misa",
    titulo: "Ceremonia religiosa",
    lugar: "Parroquia Santa María de Guadalupe",
    hora: "1:00 PM",
    direccion:
      "Av. 5 de Mayo 6, Centro, 40890 Zihuatanejo, Gro.",
    referencia: "",
    ubicacion:
      "https://maps.app.goo.gl/WuaE2XJReRbo5jEz9",
    icono: Church,
  },
  {
    id: "baile",
    titulo: "Recepción y baile",
    lugar: "Novia Mía Eventos",
    hora: "",
    direccion:
      "Av. Cuauhtémoc 59, Centro, 40880 Zihuatanejo, Gro.",
    referencia:
      "A un costado de la biblioteca municipal.",
    ubicacion:
      "https://maps.app.goo.gl/1ebJGbyvK3iw8fMPA",
    icono: Music,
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

const animacion = {
  oculto: {
    opacity: 0,
    y: 30,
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

const Ornamento = ({ claro = false }) => {

  const color = claro
    ? COLORES.marfil
    : COLORES.plumbago;

  return (
    <div className="flex items-center justify-center gap-2">

      <span
        className="h-px w-14 sm:w-20"
        style={{
          background: `linear-gradient(
            to right,
            transparent,
            ${color}
          )`,
        }}
      />

      <svg
        width="46"
        height="18"
        viewBox="0 0 46 18"
        fill="none"
        aria-hidden="true"
        style={{ color }}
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
        className="h-px w-14 sm:w-20"
        style={{
          background: `linear-gradient(
            to left,
            transparent,
            ${color}
          )`,
        }}
      />

    </div>
  );
};

// ==========================================
// ESQUINAS DECORATIVAS
// ==========================================

const Esquina = ({ className }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    className={`
      pointer-events-none
      absolute
      w-[48px]
      text-[#6482AC]
      sm:w-[65px]
      ${className}
    `}
  >
    <g
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 78 V2 H78" />

      <path
        d="
          M2 50
          C30 50 50 30 50 2
        "
      />

      <path
        d="
          M2 28
          C22 35 35 22 28 2
        "
      />

      <path
        d="
          M7 7
          C30 2 32 32 7 7
        "
      />

      <path
        d="
          M10 40
          C25 36 36 25 40 10
        "
        opacity="0.6"
      />
    </g>
  </svg>
);

// ==========================================
// TARJETA DE UBICACIÓN
// ==========================================

const TarjetaEvento = ({ evento }) => {

  const Icono = evento.icono;

  return (
    <motion.article
      variants={animacion}
      initial="oculto"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className="
        relative
        flex h-full w-full
        flex-col
        items-center
        overflow-hidden
        rounded-[12px]
        border border-[#BCCDE2]/70
        bg-[#F6F3EE]
        px-7 py-12
        text-center
        text-[#36547C]
        shadow-[0_15px_40px_rgba(20,40,65,0.25)]
        sm:px-10
        sm:py-14
      "
    >

      {/* ======================================
          MARCO INTERIOR
      ====================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-[9px]
          rounded-[6px]
          border border-[#6482AC]/30
        "
      />

      {/* ======================================
          ESQUINAS DECORATIVAS
      ====================================== */}

      <Esquina
        className="
          left-3 top-3
          opacity-70
        "
      />

      <Esquina
        className="
          right-3 top-3
          -scale-x-100
          opacity-70
        "
      />

      <Esquina
        className="
          bottom-3 left-3
          -scale-y-100
          opacity-70
        "
      />

      <Esquina
        className="
          bottom-3 right-3
          rotate-180
          opacity-70
        "
      />

      {/* ======================================
          ICONO PRINCIPAL
      ====================================== */}

      <div
        className="
          relative
          mb-6
          flex h-[85px] w-[85px]
          items-center
          justify-center
          rounded-full
          border border-[#6482AC]/50
          bg-[#BCCDE2]/35
          text-[#36547C]
        "
      >
        <div
          aria-hidden="true"
          className="
            absolute inset-[5px]
            rounded-full
            border border-[#6482AC]/20
          "
        />

        <Icono
          size={38}
          strokeWidth={1.2}
        />
      </div>

      {/* ======================================
          TÍTULO DEL EVENTO
      ====================================== */}

      <h3
        className="
          xv-celebracion-script
          text-[39px]
          leading-tight
          text-[#36547C]
          sm:text-[46px]
        "
      >
        {evento.titulo}
      </h3>

      {/* DIVISOR */}

      <div className="my-5">
        <Ornamento />
      </div>

      {/* ======================================
          NOMBRE DEL LUGAR
      ====================================== */}

      <h4
        className="
          xv-celebracion-serif
          max-w-[350px]
          text-[28px]
          font-semibold
          leading-tight
          text-[#36547C]
          sm:text-[32px]
        "
      >
        {evento.lugar}
      </h4>

      {/* ======================================
          HORA DEL EVENTO
      ====================================== */}

      {evento.hora && (
        <div
          className="
            mt-6
            flex items-center
            justify-center
            gap-3
            text-[#36547C]
          "
        >
          <Clock3
            size={22}
            strokeWidth={1.4}
          />

          <p
            className="
              xv-celebracion-serif
              text-[24px]
              font-semibold
              tracking-wide
            "
          >
            {evento.hora}
          </p>
        </div>
      )}

      {/* ======================================
          DIRECCIÓN
      ====================================== */}

      <div
        className="
          mx-auto mt-7
          max-w-[320px]
        "
      >

        <MapPin
          size={23}
          strokeWidth={1.4}
          className="
            mx-auto mb-3
            text-[#6482AC]
          "
        />

        <p
          className="
            xv-celebracion-serif
            text-[20px]
            font-medium
            leading-relaxed
            text-[#36547C]
            sm:text-[22px]
          "
        >
          {evento.direccion}
        </p>

        {/* REFERENCIA ADICIONAL */}

        {evento.referencia && (
          <p
            className="
              xv-celebracion-serif
              mt-3
              text-[18px]
              italic
              leading-relaxed
              text-[#36547C]/90
            "
          >
            {evento.referencia}
          </p>
        )}

      </div>

      {/* ======================================
          BOTÓN GOOGLE MAPS
      ====================================== */}

      <div className="mt-auto w-full pt-9">

        <motion.a
          href={evento.ubicacion}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver ubicación de ${evento.lugar}`}
          whileHover={{
            scale: 1.03,
            y: -2,
          }}
          whileTap={{
            scale: 0.97,
          }}
          className="
            mx-auto
            flex w-full
            max-w-[270px]
            items-center
            justify-center
            gap-3
            rounded-full
            border border-[#36547C]
            bg-[#36547C]
            px-6 py-4
            text-[#F6F3EE]
            shadow-[0_6px_18px_rgba(54,84,124,0.15)]
            transition-colors
            duration-300
            hover:bg-[#6482AC]
            hover:border-[#6482AC]
          "
        >

          <Navigation
            size={18}
            strokeWidth={1.5}
          />

          <span
            className="
              xv-celebracion-serif
              text-[19px]
              font-semibold
              tracking-wide
            "
          >
            Ver ubicación
          </span>

        </motion.a>

      </div>

    </motion.article>
  );
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Celebracion = () => {
  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        px-5 py-20
        text-center
        text-[#F6F3EE]
        sm:px-10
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

        .xv-celebracion-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-celebracion-serif {
          font-family: "Cormorant Garamond", Georgia, serif;
        }
      `}</style>

      {/* ======================================
          MARCO DECORATIVO EXTERIOR
      ====================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-3
          border border-[#F6F3EE]/20
          sm:inset-5
        "
      />

      {/* ======================================
          CONTENIDO PRINCIPAL
      ====================================== */}

      <div className="relative mx-auto max-w-6xl">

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
          className="mx-auto max-w-2xl"
        >

          {/* ICONO */}

          <MapPin
            size={38}
            strokeWidth={1.2}
            className="
              mx-auto mb-5
              text-[#F6F3EE]
            "
          />

          {/* TÍTULO PRINCIPAL */}

          <h2
            className="
              xv-celebracion-script
              text-[52px]
              leading-tight
              text-[#F6F3EE]
              sm:text-[66px]
              md:text-[76px]
            "
            style={{
              textShadow:
                "0 3px 12px rgba(20,40,65,0.2)",
            }}
          >
            Mi celebración
          </h2>

          {/* ORNAMENTO CLARO */}

          <div className="my-6">
            <Ornamento claro />
          </div>

          {/* DESCRIPCIÓN */}

          <p
            className="
              xv-celebracion-serif
              mx-auto
              max-w-lg
              text-[21px]
              font-medium
              leading-relaxed
              text-[#F6F3EE]/95
              sm:text-[25px]
            "
          >
            Acompáñame a celebrar este día
            tan especial en mi vida.
          </p>

          {/* ======================================
              FECHA DEL EVENTO
          ====================================== */}

          <div
            className="
              mx-auto mt-8
              flex w-fit
              items-center
              justify-center
              gap-3
              rounded-full
              border border-[#F6F3EE]/50
              bg-[#F6F3EE]/10
              px-5 py-3
              sm:px-8
            "
          >

            <CalendarDays
              size={23}
              strokeWidth={1.4}
              className="
                shrink-0
                text-[#F6F3EE]
              "
            />

            <p
              className="
                xv-celebracion-serif
                text-[19px]
                font-semibold
                uppercase
                tracking-[0.12em]
                text-[#F6F3EE]
                sm:text-[23px]
              "
            >
              {FECHA}
            </p>

          </div>

        </motion.div>

        {/* ======================================
            UBICACIONES
        ====================================== */}

        <div
          className="
            mx-auto mt-12
            grid max-w-[1000px]
            grid-cols-1
            items-stretch
            gap-7
            sm:mt-16
            md:grid-cols-2
            md:gap-10
          "
        >
          {eventos.map((evento) => (
            <TarjetaEvento
              key={evento.id}
              evento={evento}
            />
          ))}
        </div>

        {/* ======================================
            FRASE FINAL
        ====================================== */}

        <motion.div
          variants={animacion}
          initial="oculto"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 sm:mt-16"
        >

          <p
            className="
              xv-celebracion-serif
              mx-auto
              max-w-lg
              text-[22px]
              italic
              leading-relaxed
              text-[#F6F3EE]
              sm:text-[26px]
            "
          >
            Tu presencia hará que este día
            sea aún más inolvidable.
          </p>

          <div className="mt-7">
            <Ornamento claro />
          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Celebracion;
