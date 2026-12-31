
"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

// ==========================================
// INFORMACIÓN EDITABLE - WEDLY XV
// ==========================================

const NOMBRE = "Karla Larissa";
const MUSICA_URL = "/musica.mp3";
const VOLUMEN_INICIAL = 0.45;

// ==========================================
// PALETA - AZUL PLUMBAGO
// ==========================================

const COLORES = {
  plumbago: "#6482AC",
  azulProfundo: "#36547C",
  azulSuave: "#BCCDE2",
  marfil: "#F6F3EE",
  blanco: "#FFFFFF",
};

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

const Musica = () => {
  const audioRef = useRef(null);

  const [mostrarModal, setMostrarModal] = useState(true);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [silenciado, setSilenciado] = useState(false);
  const [cargando, setCargando] = useState(false);

  // ==========================================
  // CONFIGURACIÓN DEL AUDIO
  // ==========================================

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = VOLUMEN_INICIAL;

    const detenerCarga = () => {
      setCargando(false);
    };

    const detectarReproduccion = () => {
      setReproduciendo(true);
      setCargando(false);
    };

    const detectarPausa = () => {
      setReproduciendo(false);
      setCargando(false);
    };

    const detectarSilencio = () => {
      setSilenciado(audio.muted);
    };

    const detectarError = () => {
      setCargando(false);
      setReproduciendo(false);
    };

    audio.addEventListener("playing", detectarReproduccion);
    audio.addEventListener("pause", detectarPausa);
    audio.addEventListener("canplay", detenerCarga);
    audio.addEventListener("error", detectarError);
    audio.addEventListener("volumechange", detectarSilencio);

    return () => {
      audio.removeEventListener("playing", detectarReproduccion);
      audio.removeEventListener("pause", detectarPausa);
      audio.removeEventListener("canplay", detenerCarga);
      audio.removeEventListener("error", detectarError);
      audio.removeEventListener("volumechange", detectarSilencio);
    };
  }, []);

  // ==========================================
  // REPRODUCIR MÚSICA
  // ==========================================

  const reproducirMusica = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      setCargando(true);

      audio.muted = false;
      setSilenciado(false);

      await audio.play();

      setReproduciendo(true);
    } catch (error) {
      console.error("No se pudo reproducir la música:", error);
    } finally {
      setCargando(false);
      setMostrarModal(false);
    }
  };

  // ==========================================
  // CONTINUAR SIN MÚSICA
  // ==========================================

  const continuarSinMusica = () => {
    const audio = audioRef.current;

    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    setReproduciendo(false);
    setCargando(false);
    setMostrarModal(false);
  };

  // ==========================================
  // REPRODUCIR / PAUSAR
  // ==========================================

  const alternarReproduccion = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        setCargando(true);

        await audio.play();

        setReproduciendo(true);
      } catch (error) {
        console.error("No se pudo reproducir la música:", error);
      } finally {
        setCargando(false);
      }
    } else {
      audio.pause();
      setReproduciendo(false);
    }
  };

  // ==========================================
  // SILENCIAR / ACTIVAR SONIDO
  // ==========================================

  const alternarSilencio = () => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.muted = !audio.muted;
    setSilenciado(audio.muted);
  };

  // ==========================================
  // ORNAMENTO DECORATIVO
  // ==========================================

  const Ornamento = () => (
    <div className="flex items-center justify-center gap-2">
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#F6F3EE]/80" />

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

      <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#F6F3EE]/80" />
    </div>
  );

  return (
    <>
      {/* ======================================
          TIPOGRAFÍAS
      ====================================== */}

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:wght@400;500;600&display=swap");

        .xv-musica-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-musica-serif {
          font-family: "Cormorant Garamond", Georgia, serif;
        }
      `}</style>

      {/* ======================================
          AUDIO
      ====================================== */}

      <audio
        ref={audioRef}
        src={MUSICA_URL}
        loop
        preload="auto"
      />

      {/* ======================================
          MODAL DE BIENVENIDA
      ====================================== */}

      <AnimatePresence>
        {mostrarModal && (
          <motion.div
            className="
              fixed inset-0 z-[9999]
              flex items-center justify-center
              overflow-y-auto
              bg-[#20354F]/75
              px-5 py-5
              backdrop-blur-lg
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="musica-titulo"
              className="
                relative
                w-full max-w-[420px]
                max-h-[90dvh]
                overflow-y-auto
                rounded-[16px]
                border border-[#BCCDE2]/70
                px-7 py-9
                text-center
                text-[#F6F3EE]
                shadow-[0_25px_80px_rgba(20,40,65,0.45)]
                sm:px-10 sm:py-11
              "
              style={{
                background: `linear-gradient(
                  145deg,
                  ${COLORES.azulProfundo} 0%,
                  ${COLORES.plumbago} 52%,
                  ${COLORES.azulProfundo} 100%
                )`,
              }}
              initial={{
                opacity: 0,
                y: 30,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 20,
                scale: 0.96,
              }}
              transition={{
                duration: 0.55,
                ease: "easeOut",
              }}
            >
              {/* MARCO INTERIOR */}

              <div
                className="
                  pointer-events-none
                  absolute inset-[10px]
                  rounded-[10px]
                  border border-[#F6F3EE]/35
                "
              />

              {/* BOTÓN CERRAR */}

              <button
                type="button"
                onClick={continuarSinMusica}
                aria-label="Cerrar ventana de música"
                className="
                  absolute right-5 top-5
                  z-10
                  flex h-8 w-8
                  items-center justify-center
                  rounded-full
                  text-[#F6F3EE]/80
                  transition
                  hover:bg-white/10
                  hover:text-white
                "
              >
                <X size={19} strokeWidth={1.3} />
              </button>

              {/* CONTENIDO */}

              <div className="relative z-[1]">

                {/* SUBTÍTULO */}

                <p
                  className="
                    xv-musica-serif
                    mb-3
                    text-[13px]
                    font-medium
                    uppercase
                    tracking-[0.35em]
                    text-[#F6F3EE]/90
                  "
                >
                  Mis XV Años
                </p>

                {/* NOMBRE */}

                <h2
                  id="musica-titulo"
                  className="
                    xv-musica-script
                    mb-2
                    text-[48px]
                    leading-tight
                    text-[#F6F3EE]
                    sm:text-[58px]
                  "
                  style={{
                    textShadow: "0 3px 12px rgba(20,40,65,0.25)",
                  }}
                >
                  {NOMBRE}
                </h2>

                {/* DIVISOR SUPERIOR */}

                <div className="mb-7">
                  <Ornamento />
                </div>

                {/* ICONO MUSICAL */}

                <motion.div
                  className="
                    relative
                    mx-auto mb-7
                    flex h-[100px] w-[100px]
                    items-center justify-center
                    rounded-full
                    border border-[#F6F3EE]/80
                    bg-[#36547C]/35
                    text-[#F6F3EE]
                    shadow-[0_8px_25px_rgba(20,40,65,0.2)]
                  "
                  animate={{
                    scale: [1, 1.045, 1],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div
                    className="
                      absolute inset-[6px]
                      rounded-full
                      border border-[#F6F3EE]/20
                    "
                  />

                  <Music
                    size={40}
                    strokeWidth={1.4}
                  />
                </motion.div>

                {/* TÍTULO */}

                <h3
                  className="
                    xv-musica-script
                    mb-3
                    text-[34px]
                    leading-tight
                    text-[#F6F3EE]
                    sm:text-[38px]
                  "
                >
                  Una melodía especial
                </h3>

                {/* DESCRIPCIÓN */}

                <p
                  className="
                    xv-musica-serif
                    mx-auto mb-7
                    max-w-[310px]
                    text-[17px]
                    font-medium
                    leading-relaxed
                    text-[#F6F3EE]/95
                  "
                >
                  Cada sueño tiene una melodía especial.
                  Acompáñame a disfrutar la magia de este
                  momento tan importante de mi vida.
                </p>

                {/* BOTONES */}

                <div className="flex flex-col gap-3">

                  {/* ESCUCHAR MÚSICA */}

                  <button
                    type="button"
                    onClick={reproducirMusica}
                    disabled={cargando}
                    className="
                      flex w-full
                      items-center justify-center
                      gap-3
                      rounded-full
                      border border-[#F6F3EE]
                      bg-[#F6F3EE]
                      px-5 py-4
                      text-[11px]
                      font-semibold
                      uppercase
                      tracking-[0.16em]
                      text-[#36547C]
                      shadow-[0_5px_15px_rgba(20,40,65,0.15)]
                      transition-all duration-300
                      hover:-translate-y-0.5
                      hover:bg-white
                      disabled:cursor-not-allowed
                      disabled:opacity-70
                      sm:text-xs
                    "
                  >
                    {cargando ? (
                      <>
                        <span
                          className="
                            h-4 w-4
                            animate-spin
                            rounded-full
                            border-2
                            border-[#36547C]/30
                            border-t-[#36547C]
                          "
                        />
                        Cargando
                      </>
                    ) : (
                      <>
                        <Play
                          size={16}
                          fill="currentColor"
                        />
                        Escuchar música
                      </>
                    )}
                  </button>

                  {/* CONTINUAR SIN MÚSICA */}

                  <button
                    type="button"
                    onClick={continuarSinMusica}
                    className="
                      w-full
                      rounded-full
                      border border-[#F6F3EE]/75
                      bg-transparent
                      px-5 py-4
                      text-[11px]
                      font-medium
                      uppercase
                      tracking-[0.14em]
                      text-[#F6F3EE]
                      transition-all duration-300
                      hover:bg-[#F6F3EE]/10
                      sm:text-xs
                    "
                  >
                    Continuar sin música
                  </button>
                </div>

                {/* DIVISOR INFERIOR */}

                <div className="mt-6">
                  <Ornamento />
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================
          CONTROLES FLOTANTES
      ====================================== */}

      <AnimatePresence>
        {!mostrarModal && (
          <motion.div
            className="
              fixed bottom-5 right-5
              z-[9998]
              flex items-center gap-2
              rounded-full
              border border-[#BCCDE2]/80
              bg-[#36547C]/95
              p-2
              shadow-[0_10px_30px_rgba(54,84,124,0.3)]
              backdrop-blur-md
            "
            initial={{
              opacity: 0,
              y: 25,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 15,
            }}
            transition={{
              duration: 0.45,
            }}
          >
            {/* REPRODUCIR / PAUSAR */}

            <button
              type="button"
              onClick={alternarReproduccion}
              disabled={cargando}
              aria-label={
                reproduciendo
                  ? "Pausar música"
                  : "Reproducir música"
              }
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-full
                border border-[#F6F3EE]/80
                bg-[#F6F3EE]
                text-[#36547C]
                transition-all duration-300
                hover:scale-105
                hover:bg-white
                disabled:opacity-70
              "
            >
              {cargando ? (
                <span
                  className="
                    h-4 w-4
                    animate-spin
                    rounded-full
                    border-2
                    border-[#36547C]/30
                    border-t-[#36547C]
                  "
                />
              ) : reproduciendo ? (
                <Pause
                  size={18}
                  fill="currentColor"
                />
              ) : (
                <Play
                  size={18}
                  fill="currentColor"
                />
              )}
            </button>

            {/* SILENCIAR / ACTIVAR SONIDO */}

            <button
              type="button"
              onClick={alternarSilencio}
              aria-label={
                silenciado
                  ? "Activar sonido"
                  : "Silenciar música"
              }
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                text-[#F6F3EE]
                transition-all duration-300
                hover:bg-white/15
              "
            >
              {silenciado ? (
                <VolumeX size={19} strokeWidth={1.6} />
              ) : (
                <Volume2 size={19} strokeWidth={1.6} />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Musica;
