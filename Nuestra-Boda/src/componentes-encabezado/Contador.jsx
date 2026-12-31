
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Hourglass } from "lucide-react";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY XV PLUMBAGO
// ==========================================

const NOMBRE = "Karla Larissa";

// Fecha del evento - Horario centro de México
const FECHA_EVENTO = "2027-01-30T13:00:00-06:00";

const FECHA_VISIBLE = "30 · Enero · 2027";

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
// ORNAMENTO DECORATIVO
// ==========================================

const Ornamento = () => (
  <div className="flex items-center justify-center gap-2">

    <span
      className="
        h-px w-16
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
        h-px w-16
        bg-gradient-to-l
        from-transparent
        to-[#F6F3EE]/80
        sm:w-24
      "
    />

  </div>
);

// ==========================================
// CÁLCULO DEL TIEMPO
// ==========================================

const calculateTime = (fecha) => {
  const difference = new Date(fecha).getTime() - Date.now();

  if (difference > 0) {
    return {
      Días: Math.floor(
        difference / (1000 * 60 * 60 * 24)
      ),
      Horas: Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      ),
      Minutos: Math.floor(
        (difference / (1000 * 60)) % 60
      ),
      Segundos: Math.floor(
        (difference / 1000) % 60
      ),
    };
  }

  return {
    Días: 0,
    Horas: 0,
    Minutos: 0,
    Segundos: 0,
  };
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Contador = ({
  texto = "Hay momentos que se sueñan toda la vida, y el mío está cada vez más cerca.",
  frase = "Faltan:",
  fecha = FECHA_EVENTO,
}) => {

  const [timeLeft, setTimeLeft] = useState(null);

  // ==========================================
  // ACTUALIZACIÓN DEL CONTADOR
  // ==========================================

  useEffect(() => {

    const actualizarContador = () => {
      setTimeLeft(calculateTime(fecha));
    };

    actualizarContador();

    const timer = setInterval(
      actualizarContador,
      1000
    );

    return () => clearInterval(timer);

  }, [fecha]);

  const unidades = [
    "Días",
    "Horas",
    "Minutos",
    "Segundos",
  ];

  return (
    <section
      className="
        relative
        overflow-hidden
        px-6 py-16
        text-center
        text-[#F6F3EE]
        sm:py-24
        md:py-28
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

        .xv-contador-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-contador-serif {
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
          absolute inset-3
          border border-[#F6F3EE]/20
          sm:inset-5
        "
      />

      {/* ======================================
          CONTENIDO PRINCIPAL
      ====================================== */}

      <div className="relative mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          className="text-center"
        >

          {/* ICONO RELOJ DE ARENA */}

          <motion.div
            initial={{
              opacity: 0,
              rotate: -15,
            }}
            whileInView={{
              opacity: 1,
              rotate: 0,
            }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
              mx-auto mb-5
              flex items-center
              justify-center
              text-[#F6F3EE]
            "
          >
            <Hourglass
              size={38}
              strokeWidth={1.2}
            />
          </motion.div>


          {/* DIVISOR SUPERIOR */}

          <div className="mb-6 mt-3">
            <Ornamento />
          </div>

          {/* DESCRIPCIÓN */}

          <p
            className="
              xv-contador-serif
              mx-auto
              max-w-xl
              text-[19px]
              font-medium
              leading-relaxed
              text-[#F6F3EE]/95
              sm:text-[23px]
              md:text-[25px]
            "
          >
            {texto}
          </p>

          {/* FRASE DEL CONTADOR */}

          <p
            className="
              xv-contador-serif
              mt-8
              text-[28px]
              font-medium
              text-[#F6F3EE]
              sm:mt-12
              sm:text-[34px]
            "
          >
            {frase}
          </p>

        </motion.div>

        {/* ======================================
            CUENTA REGRESIVA
        ====================================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
          }}
          viewport={{ once: true }}
          className="
            mx-auto mt-5
            grid max-w-3xl
            grid-cols-1
            sm:mt-10
            sm:grid-cols-4
          "
          role="timer"
          aria-label="Cuenta regresiva para mis XV años"
        >

          {unidades.map((item, index) => (

            <div
              key={item}
              className="
                relative
                flex flex-col
                items-center
                justify-center
                py-4
                sm:py-2
                md:py-4
              "
            >

              {/* NÚMERO */}

              <span
                className="
                  xv-contador-serif
                  text-[64px]
                  font-medium
                  leading-none
                  tabular-nums
                  text-[#F6F3EE]
                  sm:text-[65px]
                  md:text-[82px]
                "
                style={{
                  textShadow:
                    "0 3px 12px rgba(20,40,65,0.2)",
                }}
              >
                {timeLeft
                  ? String(timeLeft[item]).padStart(2, "0")
                  : "--"}
              </span>

              {/* ETIQUETA */}

              <span
                className="
                  xv-contador-serif
                  mt-2
                  text-[21px]
                  font-medium
                  tracking-wide
                  text-[#F6F3EE]
                  sm:text-[23px]
                "
              >
                {item}
              </span>

              {/* DIVISORES ENTRE NÚMEROS */}

              {index < unidades.length - 1 && (
                <>
                  {/* DIVISOR HORIZONTAL - MÓVIL */}

                  <span
                    className="
                      absolute bottom-0
                      left-1/2
                      h-px w-28
                      -translate-x-1/2
                      bg-[#F6F3EE]/45
                      sm:hidden
                    "
                  />

                  {/* DIVISOR VERTICAL - ESCRITORIO */}

                  <span
                    className="
                      absolute right-0
                      top-1/2
                      hidden
                      h-20 w-px
                      -translate-y-1/2
                      bg-[#F6F3EE]/40
                      sm:block
                    "
                  />
                </>
              )}

            </div>

          ))}

        </motion.div>

        {/* ======================================
            DECORACIÓN INFERIOR
        ====================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="mt-8 sm:mt-14"
        >

          <Ornamento />


        </motion.div>

      </div>

    </section>
  );
};

export default Contador;
