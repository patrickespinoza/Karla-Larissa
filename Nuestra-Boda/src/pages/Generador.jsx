"use client";

import React, { useState } from "react";
import {
  Crown,
  Link2,
  Copy,
  Check,
  Ticket,
} from "lucide-react";

// ==========================================
// CONFIGURACIÓN - WEDLY XV PLUMBAGO
// ==========================================

// Dejar vacío si la invitación está
// en la raíz del mismo dominio.

const URL_INVITACION = "";

const campo =
  "w-full rounded-lg border border-[#6482AC]/50 bg-white px-4 py-3 text-base text-[#36547C] outline-none focus:ring-2 focus:ring-[#6482AC]/30";

const boton =
  "flex w-full items-center justify-center gap-2 rounded-full bg-[#36547C] px-5 py-3 font-semibold text-white transition hover:bg-[#284465]";

// ==========================================
// CODIFICAR DATOS DEL INVITADO
// ==========================================

function codificar(datos) {
  const bytes = new TextEncoder().encode(
    JSON.stringify(datos)
  );

  return btoa(
    String.fromCharCode(...bytes)
  )
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function Generador() {
  const [nombre, setNombre] = useState("");
  const [pases, setPases] = useState("1");
  const [link, setLink] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [copiado, setCopiado] = useState("");

  function cambiar(setter, valor) {
    setter(valor);
    setLink("");
    setMensaje("");
    setCopiado("");
    setError("");
  }

  // ========================================
  // GENERAR INVITACIÓN SIN EXCEL
  // ========================================

  function generar(e) {
    e.preventDefault();

    const nombreLimpio = nombre.trim();
    const numero = Number(pases);

    setError("");
    setCopiado("");

    if (
      !nombreLimpio ||
      nombreLimpio.length > 160 ||
      !Number.isInteger(numero) ||
      numero < 1 ||
      numero > 100
    ) {
      setError(
        "Escribe un nombre y asigna de 1 a 100 pases."
      );
      return;
    }

    try {
      // IDENTIFICADOR ÚNICO

      const datos = {
        id: crypto.randomUUID(),
        nombre: nombreLimpio,
        pases: numero,
      };

      // CODIFICAR INVITACIÓN

      const codigo = codificar(datos);

      const url = new URL(
        URL_INVITACION || "/",
        window.location.origin
      );

      url.searchParams.set("invitacion", codigo);

      const personalizado = url.toString();

      setLink(personalizado);

      const lugares =
        numero === 1
          ? "1 lugar"
          : `${numero} lugares`;

      // MENSAJE PARA WHATSAPP

      setMensaje(`✨ Mis XV años ✨

Hola ${nombreLimpio} 🤍

Con mucha alegría te invito a compartir un día muy especial para mí.

📅 30 de enero de 2027
🎟️ Hemos reservado ${lugares} para ti.

Consulta los detalles y confirma tu asistencia en el siguiente enlace personalizado:

${personalizado}

¡Me encantará celebrar contigo!

Con cariño,
Karla Larissa 💙`);

    } catch {
      setError(
        "No se pudo generar la invitación. Verifica que estés utilizando HTTPS o localhost."
      );
    }
  }

  // ========================================
  // COPIAR ENLACE O MENSAJE
  // ========================================

  async function copiar(texto, tipo) {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(tipo);
    } catch {
      setError(
        "No se pudo copiar automáticamente. Copia el texto manualmente."
      );
    }
  }

  // ========================================
  // DISEÑO PRINCIPAL
  // ========================================

  return (
    <main
      className="
        min-h-screen bg-[#F6F3EE]
        px-5 py-12 text-[#36547C]
        sm:px-10 sm:py-16
      "
    >
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:wght@400;500;600&display=swap");

        .xv-generador-script {
          font-family: "Pinyon Script", cursive;
        }

        .xv-generador-serif {
          font-family: "Cormorant Garamond", Georgia, serif;
        }
      `}</style>

      {/* ENCABEZADO */}

      <header className="mx-auto mb-10 max-w-3xl text-center">

        <Crown
          size={39}
          strokeWidth={1.2}
          className="mx-auto mb-3"
        />

        <p className="xv-generador-script text-5xl sm:text-6xl">
          Karla Larissa
        </p>

        <h1 className="xv-generador-serif mt-3 text-3xl font-semibold sm:text-4xl">
          Generador de invitaciones
        </h1>

        <p className="mt-3">
          Personaliza el nombre y los lugares
          reservados para cada invitado.
        </p>

      </header>

      <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-2">

        {/* FORMULARIO */}

        <section className="rounded-xl border border-[#6482AC]/45 bg-white/60 p-6 shadow-sm sm:p-8">

          <h2 className="xv-generador-serif mb-6 text-3xl font-semibold">
            Crear invitación
          </h2>

          <form onSubmit={generar} className="space-y-5">

            <div>
              <label
                htmlFor="nombre-gen"
                className="mb-2 block font-medium"
              >
                Nombre o familia
              </label>

              <input
                id="nombre-gen"
                className={campo}
                placeholder="Ej. Familia Martínez"
                value={nombre}
                maxLength={160}
                required
                onChange={(e) =>
                  cambiar(setNombre, e.target.value)
                }
              />
            </div>

            <div>
              <label
                htmlFor="pases-gen"
                className="mb-2 block font-medium"
              >
                Número de lugares
              </label>

              <input
                id="pases-gen"
                type="number"
                min="1"
                max="100"
                step="1"
                className={campo}
                value={pases}
                required
                onChange={(e) =>
                  cambiar(setPases, e.target.value)
                }
              />
            </div>

            <button type="submit" className={boton}>
              <Ticket size={18} />
              Generar invitación
            </button>

          </form>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
            >
              {error}
            </p>
          )}

          {/* RESULTADOS */}

          {link && (
            <div className="mt-7 space-y-5">

              <div>
                <label
                  htmlFor="link-gen"
                  className="mb-2 block font-medium"
                >
                  Enlace personalizado
                </label>

                <textarea
                  id="link-gen"
                  className={campo + " break-all"}
                  value={link}
                  readOnly
                  rows={4}
                />

                <button
                  type="button"
                  className={boton + " mt-3"}
                  onClick={() => copiar(link, "link")}
                >
                  {copiado === "link"
                    ? <Check size={18} />
                    : <Link2 size={18} />}

                  {copiado === "link"
                    ? "Enlace copiado"
                    : "Copiar enlace"}
                </button>
              </div>

              <div>
                <label
                  htmlFor="mensaje-gen"
                  className="mb-2 block font-medium"
                >
                  Mensaje para WhatsApp
                </label>

                <textarea
                  id="mensaje-gen"
                  className={campo + " resize-y"}
                  rows={14}
                  value={mensaje}
                  onChange={(e) => {
                    setMensaje(e.target.value);
                    setCopiado("");
                  }}
                />

                <button
                  type="button"
                  className={boton + " mt-3"}
                  onClick={() =>
                    copiar(mensaje, "mensaje")
                  }
                >
                  {copiado === "mensaje"
                    ? <Check size={18} />
                    : <Copy size={18} />}

                  {copiado === "mensaje"
                    ? "Mensaje copiado"
                    : "Copiar mensaje"}
                </button>
              </div>

            </div>
          )}

        </section>

        {/* VISTA PREVIA */}

        <section className="space-y-6">

          <div
            className="
              relative flex min-h-[430px]
              flex-col items-center justify-center
              overflow-hidden px-7 py-16
              text-center text-[#F6F3EE] shadow-lg
            "
            style={{
              background:
                "linear-gradient(145deg, #36547C 0%, #6482AC 52%, #36547C 100%)",
            }}
          >

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-[#F6F3EE]/60"
            />

            <Crown
              size={62}
              strokeWidth={1.1}
              className="mb-7"
            />

            <p className="xv-generador-serif uppercase tracking-[.3em]">
              Mis XV años
            </p>

            <div className="my-5 h-px w-24 bg-[#F6F3EE]/60" />

            <p className="xv-generador-script text-[clamp(3rem,8vw,5rem)] leading-tight">
              Karla Larissa
            </p>

            <p className="xv-generador-serif mt-5 text-xl tracking-widest">
              30 · Enero · 2027
            </p>

            <p className="xv-generador-serif mt-2 text-xl">
              1:00 P. M.
            </p>

            {link && (
              <div className="mt-7 border-t border-[#F6F3EE]/40 pt-4">

                <p className="xv-generador-serif break-words text-2xl">
                  {nombre}
                </p>

                <p>
                  {pases}{" "}
                  {Number(pases) === 1
                    ? "lugar reservado"
                    : "lugares reservados"}
                </p>

              </div>
            )}

          </div>

          {link && (
            <div className="rounded-xl border border-[#6482AC]/40 bg-white/70 p-5">

              <h2 className="mb-3 font-semibold">
                Vista previa del mensaje
              </h2>

              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                {mensaje}
              </p>

              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block font-semibold underline"
              >
                Abrir invitación generada
              </a>

            </div>
          )}

        </section>

      </div>
    </main>
  );
}