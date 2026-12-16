import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  AbecedarioCursivoTool,
  PrintAlphabetButton,
} from "@/components/font-generator/AbecedarioCursivoTool";
import { QuickCopyChip } from "@/components/font-generator/QuickCopyCard";
import { transformSpanishText } from "@/lib/unicode/spanishAlphabet";

const PAGE_TITLE = "Abecedario Cursivo A-Z y Ñ: Mayúsculas y Minúsculas";
const PAGE_DESCRIPTION =
  "Consulta las 27 letras del abecedario cursivo, incluida la Ñ. Copia mayúsculas y minúsculas, elige tu estilo e imprime el alfabeto completo.";
const PAGE_CANONICAL =
  "https://letrasbonits.com/letras-cursivas/abecedario-cursivo/";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_CANONICAL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    locale: "es",
    type: "website",
    url: PAGE_CANONICAL,
  },
  twitter: {
    card: "summary",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const FAQS = [
  {
    q: "¿Qué es el abecedario cursivo?",
    a: "Es el conjunto de letras del alfabeto representadas con formas que recuerdan a la escritura cursiva. En español contiene 27 letras, incluida la Ñ. En esta página puedes consultar y copiar sus versiones digitales.",
  },
  {
    q: "¿Cuántas letras tiene el abecedario cursivo?",
    a: "El abecedario español tiene 27 letras, desde la A hasta la Z, incluida la Ñ. Cada letra puede representarse en mayúscula y minúscula.",
  },
  {
    q: "¿Cómo copiar una letra cursiva?",
    a: "Selecciona un estilo y pulsa la letra que quieras utilizar. Después, pega el carácter en un campo de texto compatible.",
  },
  {
    q: "¿Puedo copiar el abecedario cursivo completo?",
    a: "Sí. Utiliza los botones para copiar todas las mayúsculas, todas las minúsculas o el abecedario completo en el estilo seleccionado.",
  },
  {
    q: "¿Cómo se escribe la Ñ en cursiva digital?",
    a: "Puede representarse mediante una N estilizada seguida de una virgulilla combinante. Por ejemplo, 𝓝̃ o 𝓷̃. Si el resultado no se muestra correctamente, utiliza la Ñ normal.",
  },
  {
    q: "¿Cómo puedo imprimir el abecedario cursivo?",
    a: "Selecciona el estilo que prefieras y pulsa Imprimir abecedario. Se abrirá el cuadro de impresión del navegador con una tabla de las 27 letras.",
  },
  {
    q: "¿Puedo guardar el abecedario cursivo en PDF?",
    a: "Sí, si tu navegador dispone de la opción Guardar como PDF. Pulsa Imprimir abecedario y selecciona esa opción como destino.",
  },
  {
    q: "¿Las letras cursivas digitales son iguales a las manuscritas?",
    a: "No. Los caracteres digitales representan letras estilizadas que se pueden copiar como texto. La escritura manuscrita requiere aprender los trazos, movimientos y uniones de cada letra.",
  },
  {
    q: "¿Por qué algunas letras aparecen como cuadrados?",
    a: "Puede ocurrir cuando la aplicación o la fuente del dispositivo no admite determinados caracteres. Prueba otro estilo o utiliza letras normales.",
  },
  {
    q: "¿Puedo utilizar el abecedario cursivo en Instagram?",
    a: "Puedes probar estas letras en la biografía, publicaciones y otros campos compatibles. El nombre de usuario tiene restricciones adicionales y puede no aceptar caracteres decorativos.",
  },
  {
    q: "¿Cuál es la diferencia entre cursiva y script?",
    a: "Son conceptos relacionados, pero no idénticos. Script suele describir estilos que recuerdan a la escritura o caligrafía, mientras que cursiva puede utilizarse de forma más amplia para estilos inclinados o manuscritos.",
  },
];

const EXAMPLE_WORDS = [
  "hola",
  "amor",
  "vida",
  "Elena",
  "Carlos",
  "María",
  "niño",
  "mañana",
  "sueño",
  "corazón",
];

export default function AbecedarioCursivoPage() {
  const transformedExamples = EXAMPLE_WORDS.map((word) => ({
    original: word,
    cursive: transformSpanishText(word, "cursive-bold-script"),
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://letrasbonits.com/#website",
        url: "https://letrasbonits.com/",
        name: "LetrasBonitas",
        description:
          "Generador de letras bonitas y recursos tipográficos en español.",
        inLanguage: "es",
      },
      {
        "@type": "WebPage",
        "@id": `${PAGE_CANONICAL}#webpage`,
        url: PAGE_CANONICAL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        inLanguage: "es",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_CANONICAL}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: "https://letrasbonits.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Letras Cursivas",
            item: "https://letrasbonits.com/letras-cursivas/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Abecedario Cursivo",
            item: PAGE_CANONICAL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_CANONICAL}#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <main className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Compact Hero */}
      <header className="hero-saas hero-saas--compact hero-saas--cursivas">
        <div className="hero-saas__watermark-right" aria-hidden="true">
          𝒜 𝓑 𝓒
        </div>
        <div className="hero-saas__content">
          <Breadcrumbs
            items={[
              { label: "Inicio", href: "/" },
              { label: "Letras Cursivas", href: "/letras-cursivas/" },
              { label: "Abecedario Cursivo" },
            ]}
          />
          <span className="hero-saas__badge">🔤 ALFABETO COMPLETO · 27 LETRAS</span>
          <h1 className="hero-saas__title">
            Abecedario Cursivo:{" "}
            <span className="gradient-text-cyan">Mayúsculas y Minúsculas</span>
          </h1>
          <p className="hero-saas__lead">
            Consulta el abecedario cursivo completo con las 27 letras del español, desde la A hasta la Z, incluida la Ñ. Explora las mayúsculas y minúsculas, elige un estilo y copia cualquier letra para utilizarla en nombres, biografías o textos decorativos.
          </p>
          <p className="text-sm text-slate-300 mt-2 mb-0">
            También puedes copiar el alfabeto entero, imprimirlo como referencia o convertir tus propias palabras en letras cursivas.
          </p>
        </div>
      </header>

      {/* 2, 3, 4. Interactive Alphabet, Accented Characters & Complete Text Generator */}
      <AbecedarioCursivoTool />

      {/* 5. Quick Copying Instructions */}
      <section
        className="prose-card mt-8 mb-8 no-print"
        aria-labelledby="how-to-copy-alphabet"
      >
        <h2
          id="how-to-copy-alphabet"
          className="text-lg font-extrabold text-slate-900 mt-0 mb-3"
        >
          ¿Cómo copiar y pegar letras del abecedario cursivo?
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 list-none p-0 m-0 mb-3">
          {[
            "Selecciona el estilo de letra que prefieras.",
            "Busca una letra o explora el abecedario completo.",
            "Pulsa la mayúscula o minúscula que quieras copiar.",
            "Abre la aplicación donde deseas utilizarla y pega el carácter.",
          ].map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed"
            >
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="text-xs text-slate-600 mb-1.5">
          En Android y iPhone, mantén pulsado el campo de texto y selecciona Pegar. En Windows, puedes utilizar Ctrl + V y, en Mac, Cmd + V.
        </p>
        <p className="text-xs text-slate-600 m-0">
          Para copiar una palabra completa, utiliza el conversor de letras cursivas que aparece en esta misma página.
        </p>
      </section>

      {/* 6, 7, 8. Informational Article, Printable Reference & FAQs */}
      <article className="content-article no-print">
        <section className="article-section">
          <h2>¿Qué es el abecedario cursivo?</h2>
          <p>
            El abecedario cursivo es el conjunto de letras del alfabeto representadas mediante formas inclinadas, redondeadas o decorativas que recuerdan a la escritura manual. En español está compuesto por{" "}
            <a
              href="https://www.rae.es/diccionario-estudiante/docs/ortografia.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline font-semibold"
            >
              27 letras, desde la A hasta la Z, incluida la Ñ
            </a>
            .
          </p>
          <p>
            En esta página puedes consultar versiones digitales del alfabeto y copiar letras individuales para crear nombres, iniciales, títulos o biografías. Estos caracteres estilizados no equivalen necesariamente a la escritura cursiva que se aprende con lápiz y papel.
          </p>
          <p>
            Las mayúsculas suelen utilizarse para iniciales y nombres propios, mientras que las minúsculas permiten formar palabras completas con una apariencia más uniforme.
          </p>
        </section>

        <section className="article-section">
          <h2>Letras cursivas mayúsculas y minúsculas</h2>
          <p>
            Las mayúsculas y minúsculas tienen diferentes formas dentro de un mismo estilo cursivo. Puedes combinar ambas para escribir nombres propios, destacar iniciales o mantener un texto fácil de leer.
          </p>

          <h3>Letras cursivas mayúsculas</h3>
          <p>
            Las mayúsculas son útiles para iniciales, títulos cortos y monogramas. Por ejemplo, puedes utilizar la A, la M o la S en cursiva para personalizar un nombre.
          </p>
          <p className="mb-2">Ejemplos:</p>
          <div className="flex flex-wrap gap-2 my-2">
            {["𝓐", "𝓜", "𝓢", "𝓡", "𝓛"].map((ch) => (
              <QuickCopyChip key={ch} text={ch} label={`Copiar mayúscula ${ch}`} />
            ))}
          </div>

          <h3>Letras cursivas minúsculas</h3>
          <p>
            Las minúsculas permiten crear palabras con una apariencia más suave. Son adecuadas para frases cortas y textos decorativos.
          </p>
          <p className="mb-2">Ejemplos:</p>
          <div className="flex flex-wrap gap-2 my-2">
            {["𝓪", "𝓮", "𝓲", "𝓸", "𝓾"].map((ch) => (
              <QuickCopyChip key={ch} text={ch} label={`Copiar minúscula ${ch}`} />
            ))}
          </div>

          <h3>Cómo combinar mayúsculas y minúsculas</h3>
          <p>
            Puedes escribir una inicial en mayúscula y continuar con letras minúsculas para mantener una apariencia natural.
          </p>
          <p className="mb-2">Por ejemplo:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-2">
            {[
              { label: "Ana", value: "𝓐𝓷𝓪" },
              { label: "Carlos", value: "𝓒𝓪𝓻𝓵𝓸𝓼" },
              { label: "Luna", value: "𝓛𝓾𝓷𝓪" },
              { label: "Mateo", value: "𝓜𝓪𝓽𝓮𝓸" },
            ].map((item) => (
              <QuickCopyChip
                key={item.label}
                text={item.value}
                label={`Copiar ${item.label}: ${item.value}`}
              />
            ))}
          </div>
          <p>Haz clic en cualquiera de estos ejemplos para copiarlo.</p>
        </section>

        <section className="article-section">
          <h2>¿Cómo se escribe la Ñ en cursiva?</h2>
          <p>
            La Ñ es la decimoquinta letra del abecedario español y se sitúa entre la N y la O. En la escritura a mano, se distingue de la N por la virgulilla que aparece encima.
          </p>
          <p>
            En los alfabetos digitales estilizados, Unicode no dispone de una Ñ matemática cursiva independiente. Para mostrar una versión decorativa, se puede combinar una N estilizada con una virgulilla.
          </p>
          <p className="mb-2">Ejemplos:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-2">
            {[
              { label: "N mayúscula", value: "𝓝" },
              { label: "Ñ mayúscula", value: "𝓝̃" },
              { label: "n minúscula", value: "𝓷" },
              { label: "ñ minúscula", value: "𝓷̃" },
            ].map((item) => (
              <QuickCopyChip
                key={item.label}
                text={item.value}
                label={`Copiar ${item.label}: ${item.value}`}
              />
            ))}
          </div>
          <p>
            Esta diferencia debe conservarse al copiar palabras como niño, mañana o sueño. Eliminar la virgulilla puede cambiar el significado de una palabra.
          </p>
          <p>
            Si tu dispositivo no representa correctamente la Ñ estilizada, puedes utilizar la Ñ normal sin perder el significado del texto.
          </p>
        </section>

        <section className="article-section">
          <h2>Ejemplos de palabras y nombres en cursiva</h2>
          <p>
            El abecedario cursivo puede utilizarse para formar palabras completas, nombres propios y frases cortas. Estos ejemplos permiten comparar el texto original con su versión decorativa.
          </p>
          <div className="table-wrapper">
            <table className="content-table">
              <thead>
                <tr>
                  <th>Texto original</th>
                  <th>Texto cursivo</th>
                  <th>Copiar</th>
                </tr>
              </thead>
              <tbody>
                {transformedExamples.map((row) => (
                  <tr key={row.original}>
                    <td>{row.original}</td>
                    <td className="text-lg">{row.cursive}</td>
                    <td>
                      <QuickCopyChip
                        text={row.cursive}
                        label={`Copiar ${row.original} en cursiva: ${row.cursive}`}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Para convertir otras palabras o crear frases más largas, utiliza el{" "}
            <Link href="/letras-cursivas/" className="text-indigo-600 hover:underline font-semibold">
              generador de letras cursivas
            </Link>
            . Revisa que las tildes y los caracteres especiales se conserven antes de copiar el resultado.
          </p>
        </section>

        <section className="article-section">
          <h2>Letras cursivas para nombres, redes sociales y juegos</h2>
          <p>
            Las letras del abecedario cursivo se utilizan con frecuencia para personalizar nombres propios, iniciales, biografías y perfiles.
          </p>
          <p>
            Si buscas estilos más ornamentales para una inicial o un nombre, explora nuestra colección de{" "}
            <Link
              href="/letras-cursivas/letras-cursivas-elegantes/"
              className="text-indigo-600 hover:underline font-semibold"
            >
              letras cursivas elegantes
            </Link>
            .
          </p>

          <h3>Biografías e Instagram</h3>
          <p>
            Una biografía corta puede combinar texto normal con algunas palabras en cursiva para mantener una lectura clara. Si quieres personalizar la descripción de tu perfil, consulta nuestras{" "}
            <Link
              href="/letras-para-instagram/letras-para-bio/"
              className="text-indigo-600 hover:underline font-semibold"
            >
              letras para bio de Instagram
            </Link>
            .
          </p>
          <p>
            Para transformar una frase completa, utiliza la herramienta de{" "}
            <Link
              href="/letras-cursivas/letras-cursivas-para-copiar-y-pegar/"
              className="text-indigo-600 hover:underline font-semibold"
            >
              letras cursivas para copiar y pegar
            </Link>
            .
          </p>

          <h3>WhatsApp y nombres de juegos</h3>
          <p>
            Puedes copiar letras y nombres cortos para probarlos en estados, mensajes o perfiles de juegos cuando la plataforma admita estos caracteres. Para opciones orientadas a gaming, consulta{" "}
            <Link
              href="/nombres-para-free-fire/"
              className="text-indigo-600 hover:underline font-semibold"
            >
              nombres para Free Fire
            </Link>
            .
          </p>
        </section>

        <section className="article-section">
          <h2>Abecedario cursivo para tatuajes, firmas y diseño</h2>
          <p>
            Las letras cursivas también pueden servir como referencia visual para estudiar iniciales de tatuajes o bocetos de firmas. Por ejemplo, puedes comparar la A en diferentes variantes: A, 𝓐, 𝒜, 𝐴, 𝘈.
          </p>
          <p>
            No obstante, un carácter Unicode no sustituye a un diseño tipográfico profesional ni a una firma manuscrita. Para un tatuaje o proyecto gráfico definitivo, conviene revisar el trazo final con un profesional.
          </p>
        </section>

        <section className="article-section">
          <h2>¿Cuál es el mejor estilo de letra cursiva y cómo elegirlo?</h2>
          <p>
            No existe un único estilo adecuado para todos los usos. Para nombres cortos o iniciales funcionan bien los estilos ornamentales, mientras que para biografías o frases es preferible una cursiva más limpia como <strong>𝓱𝓸𝓵𝓪</strong> o una{" "}
            <Link href="/letras-manuscritas/" className="text-indigo-600 hover:underline font-semibold">
              letra manuscrita
            </Link>{" "}
            legible.
          </p>
          <div className="table-wrapper">
            <table className="content-table">
              <thead>
                <tr>
                  <th>Uso</th>
                  <th>Estilo recomendado</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Nombre personal</td><td>Cursiva elegante</td></tr>
                <tr><td>Biografía</td><td>Cursiva sencilla</td></tr>
                <tr><td>Redes sociales</td><td>Script legible</td></tr>
                <tr><td>Nombre de juego</td><td>Cursiva combinada con símbolos</td></tr>
                <tr><td>Inicial</td><td>Script decorativo</td></tr>
                <tr><td>Texto corto</td><td>Cursiva ligera o itálica</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Antes de publicar un texto, comprueba que las mayúsculas y minúsculas se distingan bien, que se conserven las tildes y la Ñ, y que el resultado se vea correctamente en tu dispositivo.
          </p>
        </section>

        <section className="article-section">
          <h2>Compatibilidad Unicode y accesibilidad</h2>
          <p>
            Los caracteres que se utilizan en muchos conversores de letras cursivas pertenecen a{" "}
            <a
              href="https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-22/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline font-semibold"
            >
              conjuntos Unicode
            </a>{" "}
            diseñados originalmente para usos matemáticos. No son equivalentes a aplicar una fuente cursiva al texto normal.
          </p>
          <p>
            Por esta razón, algunas aplicaciones, buscadores y lectores de pantalla pueden interpretar estas letras de manera diferente. Utiliza el texto decorativo principalmente en palabras cortas y conserva una versión con letras normales cuando la legibilidad sea importante.
          </p>
          <p>
            Si una letra aparece como un cuadro vacío, prueba otro estilo o utiliza el carácter original. La apariencia puede variar entre Android, iPhone y distintas aplicaciones.
          </p>
        </section>

        <section className="article-section">
          <h2>Diferencia entre letra cursiva digital y caligrafía</h2>
          <p>
            No todas las letras que parecen cursivas funcionan de la misma manera. La escritura a mano, las fuentes tipográficas y los caracteres Unicode son recursos diferentes.
          </p>
          <div className="table-wrapper">
            <table className="content-table">
              <thead>
                <tr>
                  <th>Tipo de letra</th>
                  <th>Cómo funciona</th>
                  <th>Uso recomendado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cursiva digital Unicode</td>
                  <td>Utiliza caracteres estilizados que se pueden copiar como texto</td>
                  <td>Biografías, iniciales y mensajes</td>
                </tr>
                <tr>
                  <td>Cursiva tipográfica</td>
                  <td>Aplica una fuente o formato visual al texto normal</td>
                  <td>Documentos, libros y páginas web</td>
                </tr>
                <tr>
                  <td>Caligrafía manuscrita</td>
                  <td>Se realiza mediante trazos escritos a mano</td>
                  <td>Practicar escritura y crear diseños manuales</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Las letras digitales de esta herramienta son útiles para personalizar textos cortos. Si tu objetivo es aprender a escribir en cursiva, necesitarás practicar la forma de las letras y sus uniones mediante ejercicios de caligrafía.
          </p>
          <p>
            Para documentos de Word o Google Docs, suele ser preferible utilizar la función de cursiva o una fuente apropiada en lugar de sustituir las letras por caracteres Unicode estilizados.
          </p>
        </section>

        {/* 7. Printable Reference Explanation */}
        <section className="article-section">
          <h2>Abecedario cursivo para imprimir</h2>
          <p>
            Si prefieres consultar las letras en papel, utiliza la opción Imprimir abecedario. Puedes elegir el estilo que más te guste y obtener una tabla con las 27 letras del español en mayúsculas y minúsculas.
          </p>
          <p>
            También puedes guardar la tabla como PDF desde el cuadro de impresión de tu navegador. En lugar de elegir una impresora, selecciona Guardar como PDF, si esta opción está disponible en tu dispositivo.
          </p>
          <p>
            Esta tabla sirve como referencia visual de las letras estilizadas. No es una ficha escolar con trazos guiados, flechas o líneas punteadas para aprender caligrafía.
          </p>
          <div className="mt-3">
            <PrintAlphabetButton />
          </div>
        </section>

        {/* 8. FAQs */}
        <section className="article-section article-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Preguntas frecuentes sobre el abecedario cursivo</h2>
          <div className="faq-grid">
            {FAQS.map((faq) => (
              <details key={faq.q} className="faq-item">
                <summary className="faq-question">{faq.q}</summary>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>
      </article>

      {/* 9. Related Tools */}
      <nav className="internal-links no-print" aria-label="Páginas relacionadas">
        <div className="internal-links__header">
          <span className="internal-links__eyebrow">✨ HERRAMIENTAS RELACIONADAS</span>
          <h2 className="section-heading">Explora más estilos cursivos</h2>
        </div>
        <div className="internal-links__grid">
          <Link href="/letras-cursivas/" className="internal-link-card">
            <div className="internal-link-card__icon">✍️</div>
            <div className="internal-link-card__body">
              <div className="internal-link-card__title-row">
                <span className="internal-link-card__title">Letras Cursivas</span>
                <span className="internal-link-card__arrow">→</span>
              </div>
              <p className="internal-link-card__desc">
                Colección completa de fuentes y estilos cursivos para copiar y pegar.
              </p>
            </div>
          </Link>
          <Link
            href="/letras-cursivas/letras-cursivas-para-copiar-y-pegar/"
            className="internal-link-card"
          >
            <div className="internal-link-card__icon">📋</div>
            <div className="internal-link-card__body">
              <div className="internal-link-card__title-row">
                <span className="internal-link-card__title">Copiar y Pegar</span>
                <span className="internal-link-card__arrow">→</span>
              </div>
              <p className="internal-link-card__desc">
                Utilidad de conversión de texto cursivo directo al portapapeles.
              </p>
            </div>
          </Link>
          <Link
            href="/letras-cursivas/letras-cursivas-elegantes/"
            className="internal-link-card"
          >
            <div className="internal-link-card__icon">💎</div>
            <div className="internal-link-card__body">
              <div className="internal-link-card__title-row">
                <span className="internal-link-card__title">Cursivas Elegantes</span>
                <span className="internal-link-card__arrow">→</span>
              </div>
              <p className="internal-link-card__desc">
                Estilos caligráficos finos y sofisticados para nombres y biografías.
              </p>
            </div>
          </Link>
          <Link
            href="/letras-para-instagram/letras-para-bio/"
            className="internal-link-card"
          >
            <div className="internal-link-card__icon">📱</div>
            <div className="internal-link-card__body">
              <div className="internal-link-card__title-row">
                <span className="internal-link-card__title">Letras para Bio</span>
                <span className="internal-link-card__arrow">→</span>
              </div>
              <p className="internal-link-card__desc">
                Personaliza tu biografía de Instagram con tipografías y símbolos.
              </p>
            </div>
          </Link>
        </div>
      </nav>
    </main>
  );
}
