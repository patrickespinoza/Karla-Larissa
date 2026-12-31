"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Ticket,
  CheckCircle2,
  XCircle,
  LockKeyhole,
  Send,
} from "lucide-react";

// ==========================================
// CONFIGURACIÓN
// ==========================================

const URL_CONFIRMACION = "https://script.google.com/macros/s/AKfycbwawBwNn8fDRI069iAXkbRCs8J_1ap1DyY8o7eYljVhN_kQ9_LhvUWxwEB9vSNlYR73/exec";

const NOMBRE = "Karla Larissa";

const campo =
  "w-full rounded-lg border border-[#6482AC]/50 bg-white px-4 py-3 text-base text-[#36547C] outline-none focus:ring-2 focus:ring-[#6482AC]/30 disabled:opacity-60";

const boton =
  "flex w-full items-center justify-center gap-2 rounded-full bg-[#36547C] px-5 py-4 text-lg font-semibold text-[#F6F3EE] transition hover:bg-[#284465] disabled:cursor-not-allowed disabled:opacity-60";

// ==========================================
// DECODIFICAR INVITACIÓN
// ==========================================

function decodificar(codigo) {
  try {
    const base64 = codigo
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const bytes = Uint8Array.from(
      atob(base64),
      (c) => c.charCodeAt(0)
    );

    const datos = JSON.parse(
      new TextDecoder().decode(bytes)
    );

    if (
      !datos ||
      typeof datos.id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(datos.id) ||
      typeof datos.nombre !== "string" ||
      !datos.nombre.trim() ||
      datos.nombre.length > 160 ||
      !Number.isInteger(datos.pases) ||
      datos.pases < 1 ||
      datos.pases > 100
    ) {
      return null;
    }

    return datos;

  } catch {
    return null;
  }
}

// ==========================================
// CONEXIÓN CON GOOGLE SHEETS
// ==========================================

async function api(datos) {
  if (!URL_CONFIRMACION.startsWith("https://")) {
    throw new Error(
      "Falta configurar la URL de confirmación."
    );
  }

  const respuesta = await fetch(
    URL_CONFIRMACION,
    {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=UTF-8",
      },
      body: JSON.stringify(datos),
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      "No se pudo conectar con el registro."
    );
  }

  return await respuesta.json();
}

// ==========================================
// ORNAMENTO
// ==========================================

function Ornamento() {
  return (
    <div
      aria-hidden="true"
      className="my-7 flex items-center justify-center gap-3 text-[#6482AC]"
    >
      <span className="h-px w-16 bg-[#6482AC]/60" />

      <svg
        width="46"
        height="18"
        viewBox="0 0 46 18"
        fill="none"
      >
        <path
          d="
            M23 3 29 9 23 15 17 9Z
            M17 9C10 1 3 4 6 9S13 12 17 9
            M29 9C36 1 43 4 40 9S33 12 29 9
          "
          stroke="currentColor"
        />
      </svg>

      <span className="h-px w-16 bg-[#6482AC]/60" />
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
        pointer-events-none absolute
        w-[65px] text-[#6482AC]
        opacity-70 sm:w-[95px]
        ${className}
      `}
    >
      <g
        stroke="currentColor"
        strokeWidth="1"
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
// COMPONENTE PRINCIPAL
// ==========================================

export default function Confirmacion() {

  const [invitacion, setInvitacion] = useState(null);
  const [registro, setRegistro] = useState(null);

  const [cargando, setCargando] = useState(true);
  const [verificado, setVerificado] = useState(false);
  const [reintento, setReintento] = useState(0);

  const [asistencia, setAsistencia] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  // ========================================
  // LEER DATOS DEL GENERADOR
  // ========================================

  useEffect(() => {
    let activo = true;

    async function consultar() {
      setCargando(true);
      setVerificado(false);
      setError("");

      const codigo = new URLSearchParams(
        window.location.search
      ).get("invitacion");

      if (!codigo) {
        setInvitacion(null);
        setCargando(false);
        return;
      }

      const datos = decodificar(codigo);

      if (!datos) {
        setInvitacion(null);
        setError("El enlace de invitación no es válido.");
        setCargando(false);
        return;
      }

      setInvitacion(datos);
      setCantidad(String(datos.pases));

      try {
        const r = await api({
          accion: "consultar",
          id: datos.id,
        });

        if (!activo) return;

        if (!r.ok) {
          throw new Error(r.mensaje);
        }

        setRegistro(
          r.respondido ? r.registro : null
        );

        setVerificado(true);

      } catch (e) {
        if (activo) {
          setError(
            e.message ||
              "No se pudo verificar la invitación."
          );
        }

      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    consultar();

    return () => {
      activo = false;
    };

  }, [reintento]);

  // ========================================
  // ENVIAR CONFIRMACIÓN
  // ========================================

  async function enviar(e) {
    e.preventDefault();

    if (
      !invitacion ||
      !verificado ||
      registro ||
      enviando
    ) {
      return;
    }

    const asiste = asistencia === "si";

    const confirmados = asiste
      ? Number(cantidad)
      : 0;

    if (
      !asistencia ||
      (
        asiste &&
        (
          !Number.isInteger(confirmados) ||
          confirmados < 1 ||
          confirmados > invitacion.pases
        )
      )
    ) {
      setError(
        "Selecciona una cantidad válida de asistentes."
      );
      return;
    }

    setError("");
    setEnviando(true);

    try {
      const r = await api({
        accion: "confirmar",
        id: invitacion.id,
        nombre: invitacion.nombre,
        pases: invitacion.pases,
        asiste,
        confirmados,
        mensaje: mensaje.trim(),
      });

      if (
        r.ok ||
        r.codigo === "YA_RESPONDIO"
      ) {
        setRegistro(r.registro);
      } else {
        setError(r.mensaje);
      }

    } catch {
      // Consultar si se guardó la respuesta
      // antes de permitir otro intento.

      try {
        const r = await api({
          accion: "consultar",
          id: invitacion.id,
        });

        if (!r.ok) {
          throw new Error(r.mensaje);
        }

        if (r.respondido) {
          setRegistro(r.registro);
        } else {
          setError(
            "No se pudo registrar tu respuesta. Intenta nuevamente."
          );
        }

      } catch {
        setVerificado(false);

        setError(
          "No se pudo verificar el envío. Vuelve a consultar tu invitación."
        );
      }

    } finally {
      setEnviando(false);
    }
  }

  const datosVisibles = registro || invitacion;

  // ========================================
  // DISEÑO PRINCIPAL
  // ========================================

  return (
    <section
      id="confirmacion"
      className="
        relative w-full overflow-hidden
        bg-[#F6F3EE] px-7 py-20
        text-center text-[#36547C]
        sm:px-12 sm:py-28
      "
    >

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:wght@400;500;600&display=swap");

        .xv-rsvp-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-rsvp-serif {
          font-family: "Cormorant Garamond", Georgia, serif;
        }
      `}</style>

      {/* MARCO */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#6482AC]/35 sm:inset-6"
      />

      <Esquina className="left-5 top-5 sm:left-7 sm:top-7" />

      <Esquina className="right-5 top-5 -scale-x-100 sm:right-7 sm:top-7" />

      <Esquina className="bottom-5 left-5 -scale-y-100 sm:bottom-7 sm:left-7" />

      <Esquina className="bottom-5 right-5 rotate-180 sm:bottom-7 sm:right-7" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-xl"
      >

        {/* ENCABEZADO */}

        <Heart
          size={40}
          strokeWidth={1.2}
          className="mx-auto mb-6 text-[#6482AC]"
        />

        <h2 className="xv-rsvp-script text-[clamp(2.8rem,9vw,4.6rem)] leading-tight">
          Confirma tu asistencia
        </h2>

        <Ornamento />

        <p className="xv-rsvp-serif text-xl leading-relaxed sm:text-2xl">
          Me llenará de alegría compartir mis XV
          años contigo. Confirma tu asistencia
          para que podamos preparar cada detalle
          con cariño.
        </p>

        {/* CARGANDO */}

        {cargando ? (

          <p role="status" className="mt-10">
            Consultando tu invitación...
          </p>

        ) : !invitacion ? (

          <p className="mt-10 rounded-lg border border-[#6482AC]/40 p-5">
            {error ||
              "Abre el enlace personalizado que recibiste para confirmar tu asistencia."}
          </p>

        ) : (

          <>

            {/* NOMBRE Y PASES */}

            <div className="mx-auto mt-10 rounded-2xl border border-[#6482AC]/45 bg-white/55 p-6 sm:p-8">

              <Ticket
                size={34}
                strokeWidth={1.2}
                className="mx-auto mb-3 text-[#6482AC]"
              />

              <p className="xv-rsvp-serif text-sm font-semibold uppercase tracking-[.2em]">
                Invitación para
              </p>

              <p className="xv-rsvp-serif mt-2 break-words text-3xl font-semibold">
                {datosVisibles.nombre}
              </p>

              <p className="xv-rsvp-serif mt-3 text-xl">
                Hemos reservado{" "}
                <strong>{datosVisibles.pases}</strong>
                {" "}
                {datosVisibles.pases === 1
                  ? "lugar"
                  : "lugares"}
                {" "}para ti.
              </p>

            </div>

            {/* RESPUESTA YA REGISTRADA */}

            {registro ? (

              <div
                role="status"
                className="mt-7 rounded-xl border border-[#6482AC]/40 bg-white/50 px-5 py-7"
              >

                {registro.estado === "Confirmada" ? (
                  <CheckCircle2
                    className="mx-auto mb-3"
                    size={36}
                  />
                ) : (
                  <LockKeyhole
                    className="mx-auto mb-3"
                    size={36}
                  />
                )}

                <h3 className="xv-rsvp-serif text-2xl font-semibold">
                  {registro.estado === "Confirmada"
                    ? "¡Asistencia confirmada!"
                    : "Respuesta registrada"}
                </h3>

                <p className="mt-3">
                  {registro.estado === "Confirmada"
                    ? `Asistentes confirmados: ${registro.confirmados}.`
                    : "Registramos que no podrás asistir."}
                </p>

                <p className="mt-3 text-sm">
                  Tu respuesta quedó registrada
                  y ya no puede modificarse.
                </p>

              </div>

            ) : !verificado ? (

              <div className="mt-7 space-y-4">

                <p role="alert">{error}</p>

                <button
                  type="button"
                  className={boton}
                  onClick={() =>
                    setReintento((v) => v + 1)
                  }
                >
                  Volver a consultar
                </button>

              </div>

            ) : (

              /* FORMULARIO */

              <form
                onSubmit={enviar}
                className="mt-8 space-y-6 text-left"
              >

                <fieldset
                  disabled={enviando}
                  className="space-y-3"
                >

                  <legend className="mb-3 font-medium">
                    ¿Me acompañarás en mis XV años?
                  </legend>

                  <div className="grid gap-3 sm:grid-cols-2">

                    {[
                      {
                        valor: "si",
                        texto: "Sí asistiré",
                        Icono: CheckCircle2,
                      },
                      {
                        valor: "no",
                        texto: "No podré asistir",
                        Icono: XCircle,
                      },
                    ].map(
                      ({ valor, texto, Icono }) => (

                        <button
                          key={valor}
                          type="button"
                          aria-pressed={asistencia === valor}
                          onClick={() => {
                            setAsistencia(valor);
                            setError("");
                          }}
                          className={`
                            flex items-center justify-center
                            gap-2 rounded-xl border
                            px-4 py-4 transition
                            ${
                              asistencia === valor
                                ? "border-[#36547C] bg-[#36547C] text-white"
                                : "border-[#6482AC]/50 bg-white/70 hover:bg-[#BCCDE2]/40"
                            }
                          `}
                        >
                          <Icono size={18} />
                          {texto}
                        </button>

                      )
                    )}

                  </div>

                </fieldset>

                {/* CANTIDAD DE ASISTENTES */}

                {asistencia === "si" && (

                  <div>

                    <label
                      htmlFor="xv-numero"
                      className="mb-2 block font-medium"
                    >
                      ¿Cuántas personas asistirán en total?
                    </label>

                    <select
                      id="xv-numero"
                      className={campo}
                      value={cantidad}
                      disabled={enviando}
                      required
                      onChange={(e) =>
                        setCantidad(e.target.value)
                      }
                    >

                      {Array.from(
                        { length: invitacion.pases },
                        (_, i) => i + 1
                      ).map((n) => (

                        <option key={n} value={n}>
                          {n}{" "}
                          {n === 1
                            ? "persona"
                            : "personas"}
                        </option>

                      ))}

                    </select>

                    <p className="mt-2 text-sm">
                      Incluye tu propio lugar en el total.
                    </p>

                  </div>

                )}

                {/* MENSAJE OPCIONAL */}

                <div>

                  <label
                    htmlFor="xv-mensaje"
                    className="mb-2 block font-medium"
                  >
                    Mensaje para Karla Larissa (opcional)
                  </label>

                  <textarea
                    id="xv-mensaje"
                    rows={4}
                    maxLength={500}
                    className={campo + " resize-y"}
                    value={mensaje}
                    disabled={enviando}
                    onChange={(e) =>
                      setMensaje(e.target.value)
                    }
                    placeholder="Déjame unas palabras bonitas..."
                  />

                </div>

                <p className="text-center text-sm">
                  Revisa tus datos. Solo podrás
                  enviar una respuesta por invitación.
                </p>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={enviando || !asistencia}
                  className={boton}
                >
                  <Send size={19} />

                  {enviando
                    ? "Enviando..."
                    : "Enviar confirmación"}
                </button>

              </form>

            )}

          </>

        )}

        {/* FIRMA */}

        <Ornamento />

        <p className="xv-rsvp-script text-[44px] leading-tight sm:text-[54px]">
          {NOMBRE}
        </p>

      </motion.div>

    </section>
  );
}