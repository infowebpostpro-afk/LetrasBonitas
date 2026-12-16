import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { AestheticEmojiTool } from '@/components/font-generator/AestheticEmojiTool';
import { QuickCopyChip, BioCopyCard } from '@/components/font-generator/QuickCopyCard';

export const metadata: Metadata = {
  title: 'Emojis Aesthetic para Copiar y Pegar 🎀 + Combos',
  description:
    'Copia emojis aesthetic 🎀, crea combinaciones coquette, cute y dark o personaliza tus combos con nuestro generador para Instagram, TikTok y WhatsApp.',
  alternates: {
    canonical: 'https://letrasbonits.com/emojis/aesthetic/',
  },
  openGraph: {
    title: 'Emojis Aesthetic para Copiar y Pegar 🎀 + Combos',
    description:
      'Copia emojis aesthetic 🎀, crea combinaciones coquette, cute y dark o personaliza tus combos con nuestro generador para Instagram, TikTok y WhatsApp.',
    url: 'https://letrasbonits.com/emojis/aesthetic/',
    siteName: 'LetrasBonitas',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Emojis Aesthetic para Copiar y Pegar 🎀 + Combos',
    description:
      'Copia emojis aesthetic 🎀, crea combinaciones coquette, cute y dark o personaliza tus combos con nuestro generador para Instagram, TikTok y WhatsApp.',
  },
};

export default function AestheticEmojisPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://letrasbonits.com/emojis/aesthetic/#webpage',
        url: 'https://letrasbonits.com/emojis/aesthetic/',
        name: 'Emojis Aesthetic para Copiar y Pegar',
        description:
          'Copia emojis aesthetic 🎀, crea combinaciones coquette, cute y dark o personaliza tus combos con nuestro generador para Instagram, TikTok y WhatsApp.',
        isPartOf: {
          '@type': 'WebSite',
          name: 'LetrasBonitas',
          url: 'https://letrasbonits.com/',
        },
      },
      {
        '@type': 'WebApplication',
        '@id': 'https://letrasbonits.com/emojis/aesthetic/#tool',
        name: 'Generador de Emojis Aesthetic de LetrasBonitas',
        url: 'https://letrasbonits.com/emojis/aesthetic/',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements:
          'Requires JavaScript for interactive generation, combo builder, and one-click copying',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://letrasbonits.com/emojis/aesthetic/#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: 'https://letrasbonits.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Emojis',
            item: 'https://letrasbonits.com/emojis/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Emojis Aesthetic',
            item: 'https://letrasbonits.com/emojis/aesthetic/',
          },
        ],
      },
    ],
  };

  return (
    <main className="page-shell">
      {/* JSON-LD Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ═══ COMPACT SAAS HERO ═══ */}
      <header className="hero-saas hero-saas--compact">
        <div className="hero-saas__watermark-right" aria-hidden="true">
          🎀 🩰 🤍 🌙 ✨
        </div>
        <div className="hero-saas__content">
          <Breadcrumbs
            items={[
              { label: 'Inicio', href: '/' },
              { label: 'Emojis', href: '/emojis/' },
              { label: 'Emojis Aesthetic', href: '/emojis/aesthetic/' },
            ]}
          />
          <span className="hero-saas__badge">✨ COMBINACIONES & VIBES</span>
          <h1 className="hero-saas__title">
            Emojis Aesthetic para <span className="gradient-text-cyan">Copiar y Pegar</span>
          </h1>
          <p className="hero-saas__lead">
            Encuentra emojis aesthetic para copiar y pegar, desde lazos coquette y corazones hasta combinaciones cute, dark, minimalistas y Y2K. Elige tu estilo favorito, mezcla emojis con símbolos decorativos y crea un combo personalizado para Instagram, TikTok o WhatsApp.
          </p>
        </div>
      </header>

      {/* ═══ PRIMARY INTERACTIVE TOOL ═══ */}
      <AestheticEmojiTool />

      {/* ═══ COMPACT COPY-AND-PASTE GUIDE ═══ */}
      <section className="prose-card mb-8" aria-labelledby="how-to-copy-title">
        <h2 id="how-to-copy-title" className="text-lg font-extrabold text-slate-900 mt-0 mb-3">
          ¿Cómo copiar y pegar emojis aesthetic?
        </h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 list-none p-0 m-0 mb-3">
          {[
            'Elige una estética, un color o busca un emoji específico.',
            'Pulsa Copiar para guardar una combinación en el portapapeles.',
            'Si quieres cambiar algún elemento, selecciona Personalizar.',
            'Abre Instagram, TikTok, WhatsApp u otra aplicación y pega el resultado en un campo de texto compatible.',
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
        <p className="text-xs text-slate-600 m-0">
          En Android y iPhone, mantén pulsado el campo de texto y selecciona Pegar. En una computadora, utiliza Ctrl + V en Windows o Cmd + V en Mac.
        </p>
      </section>

      {/* ═══ SILO NAVIGATION CALLOUT ═══ */}
      <div className="prose-card mb-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 m-0">
              <span>🎯</span>
              <span>Colecciones relacionadas</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1 m-0">
              Combina emojis aesthetic con caracteres de texto y tipografías bonitas:
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <Link
              href="/emojis/para-copiar-y-pegar/"
              className="text-xs px-3.5 py-2 rounded-lg font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
            >
              Copiar y Pegar
            </Link>
            <Link
              href="/emojis/bonitos/"
              className="text-xs px-3.5 py-2 rounded-lg font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors"
            >
              Emojis Bonitos
            </Link>
            <Link
              href="/emojis/"
              className="text-xs px-3.5 py-2 rounded-lg font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              Todos los Emojis
            </Link>
            <Link
              href="/simbolos/aesthetic/"
              className="text-xs px-3.5 py-2 rounded-lg font-semibold bg-pink-50 text-pink-700 hover:bg-pink-100 transition-colors"
            >
              Símbolos Aesthetic
            </Link>
            <Link
              href="/conversor-de-letras/"
              className="text-xs px-3.5 py-2 rounded-lg font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            >
              Conversor de Letras
            </Link>
          </div>
        </div>
      </div>

      {/* ═══ COMPLETE MASTER ARTICLE & SEO CONTENT ═══ */}
      <article className="prose-section" aria-label="Guía completa sobre combinaciones de emojis aesthetic">
        {/* Intro */}
        <section className="prose-card">
          <h2>¿Qué son los emojis aesthetic?</h2>
          <p>
            Los emojis aesthetic son emojis y combinaciones decorativas que se eligen por su apariencia, color o temática. Se utilizan para personalizar biografías, nombres de perfil, publicaciones y mensajes. Puedes combinar elementos como 🎀, 🌸, 🤍 y ✨ para conseguir un estilo delicado, o utilizar 🖤, 🌙 y 🥀 para crear una estética oscura.
          </p>
          <p>
            No necesitas instalar un teclado especial. Con nuestro generador de emojis aesthetic puedes elegir una categoría, explorar combinaciones preparadas y copiar tu selección directamente. También puedes utilizarlo como conversor de emojis aesthetic, en el sentido de crear y personalizar combinaciones, sin cambiar el significado de los caracteres.
          </p>
          <p>
            Si prefieres utilizar emojis individuales, explora nuestra colección de{' '}
            <Link href="/emojis/bonitos/" className="text-indigo-600 hover:underline font-semibold">
              emojis bonitos
            </Link>
            .
          </p>
        </section>

        {/* Section 1: Combinaciones de Emojis Aesthetic */}
        <section className="prose-card">
          <h2>Combinaciones de Emojis Aesthetic</h2>
          <p>
            Una combinación aesthetic reúne varios emojis, y en algunos casos símbolos decorativos, para crear una sensación visual concreta.
          </p>
          <p>
            No existe una categoría oficial de Unicode llamada &quot;aesthetic&quot;. En este contexto usamos la palabra para organizar combinaciones por apariencia, ambiente o estilo.
          </p>
          <p>
            Estas son algunas de las estéticas que puedes explorar en el generador:
          </p>

          <h3>Coquette</h3>
          <p>
            La estética coquette suele utilizar elementos visuales delicados, románticos y decorativos.
          </p>
          <p>
            Ejemplos:
          </p>
          <ul>
            <li>🎀 🩰 🤍</li>
            <li>🦢 🎀 🕯️</li>
            <li>💌 🌷 🩷</li>
            <li>🎀 🪞 🦢</li>
            <li>🤍 🩰 🌸</li>
          </ul>
          <p>
            Si quieres añadir detalles de texto, prueba una versión como: <code>୨୧ 🎀 🤍 ୨୧</code>. La clave no es añadir todo lo que encuentres. Empieza con pocos elementos y añade otro solo cuando mejore el resultado.
          </p>

          <h3>Soft y cute</h3>
          <p>
            Las combinaciones soft suelen utilizar flores, corazones, nubes, peluches y colores visualmente suaves.
          </p>
          <p>
            Ejemplos:
          </p>
          <ul>
            <li>🌸 🧸 🫧</li>
            <li>☁️ 🩷 🌷</li>
            <li>🍓 🎀 🧸</li>
            <li>🌷 🐰 🤍</li>
            <li>🦋 🌸 ✨</li>
          </ul>
          <p>
            Puedes utilizar estas combinaciones cuando quieras que una bio o caption tenga un aspecto ligero y dulce.
          </p>

          <h3>Celestial</h3>
          <p>
            Lunas, estrellas, planetas y cielos funcionan bien cuando buscas una sensación nocturna o soñadora.
          </p>
          <p>
            Ejemplos:
          </p>
          <ul>
            <li>🌙 ✨ 🪐</li>
            <li>☁️ 🌙 ⭐</li>
            <li>🌌 💫 🌙</li>
            <li>🔮 ✨ 🪐</li>
            <li>🌙 🦋 ✨</li>
          </ul>
          <p>
            También puedes añadir símbolos de estrellas como <code>☾ ⋆ ✦ ✨</code>. Recuerda que algunos de estos elementos son símbolos de texto y no emojis. Nuestro selector los separa para que sepas qué estás añadiendo.
          </p>

          <h3>Dark</h3>
          <p>
            Para una estética más oscura puedes combinar corazones negros, lunas, flores marchitas y otros elementos con una apariencia más intensa.
          </p>
          <p>
            Ejemplos:
          </p>
          <ul>
            <li>🖤 🌙 🥀</li>
            <li>⛓️ 🖤 🌑</li>
            <li>🥀 🕯️ 🖤</li>
            <li>🦇 🌙 🖤</li>
            <li>🔮 🖤 🌧️</li>
          </ul>
          <p>
            No necesitas llenar la combinación de elementos negros. Un contraste pequeño puede hacer que el resultado sea más fácil de leer.
          </p>

          <h3>Dark academia</h3>
          <p>
            Libros, café, velas y objetos relacionados con escritura o arquitectura pueden crear una estética inspirada en estudio, bibliotecas y ambientes clásicos.
          </p>
          <p>
            Ejemplos:
          </p>
          <ul>
            <li>📚 ☕ 🕯️</li>
            <li>📖 🖋️ 🌧️</li>
            <li>🏛️ 📚 🕯️</li>
            <li>☕ 📜 🖤</li>
            <li>🦉 📖 🌙</li>
          </ul>
          <p>
            Utiliza el generador para probar diferentes órdenes hasta encontrar una combinación que encaje con el contexto.
          </p>

          <h3>Cottagecore</h3>
          <p>
            La naturaleza, flores, setas, cestas y elementos rurales aparecen con frecuencia en combinaciones cottagecore.
          </p>
          <p>
            Ejemplos:
          </p>
          <ul>
            <li>🍄 🌿 🧺</li>
            <li>🌻 🐝 🌾</li>
            <li>🍓 🌿 🫖</li>
            <li>🌼 🧺 🐌</li>
            <li>🍞 🌻 🍯</li>
          </ul>
          <p>
            Estas combinaciones pueden funcionar especialmente bien en contenido relacionado con naturaleza, cocina, jardines o ambientes tranquilos.
          </p>

          <h3>Y2K</h3>
          <p>
            La estética Y2K puede mezclar elementos digitales, brillantes y nostálgicos.
          </p>
          <p>
            Ejemplos:
          </p>
          <ul>
            <li>🪩 💿 ⭐</li>
            <li>🎧 💖 📸</li>
            <li>💿 🩷 ✨</li>
            <li>👾 ⭐ 🎧</li>
            <li>🪩 💫 💖</li>
          </ul>
          <p>
            Prueba diferentes combinaciones en lugar de asumir que todos los elementos de una misma categoría funcionan juntos.
          </p>

          <h3>Minimal</h3>
          <p>
            Una combinación aesthetic no tiene que ser larga.
          </p>
          <p>
            Ejemplos:
          </p>
          <ul>
            <li>🤍 ✨</li>
            <li>🌙 ☁️</li>
            <li>🎀 🤍</li>
            <li>🌿 ☁️</li>
            <li>🪐 ✨</li>
          </ul>
          <p>
            También puedes utilizar un único símbolo decorativo junto a un emoji: <code>⋆ 🌙</code>, <code>♡ 🎀</code>, <code>✦ 🤍</code>. Para una bio pequeña o una línea de texto corta, una composición simple puede resultar más clara que una cadena larga.
          </p>

          <h3>Emojis aesthetic kawaii y cute</h3>
          <p>
            El estilo kawaii se caracteriza por elementos tiernos, expresiones alegres y detalles pequeños. Los ositos, conejos, fresas, corazones y flores son buenas opciones para crear combinaciones dulces.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3">
            {['🐰 🍓 🩷', '🐱 🌸 🎀', '🐻 🍯 ✨', '🐥 🧸 🌷'].map(combo => (
              <QuickCopyChip key={combo} text={combo} />
            ))}
          </div>
          <p>
            Prueba estas combinaciones en mensajes, nombres de perfil o publicaciones con una temática alegre.
          </p>

          <h3>Emojis aesthetic baddie</h3>
          <p>
            Si prefieres una estética más llamativa, combina elementos relacionados con moda, seguridad y brillo. Los corazones negros, las gafas de sol y los destellos pueden ayudarte a conseguir un estilo con más contraste.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3">
            {['🕶️ 🖤 💋', '💅 💎 ✨', '🐆 👑 🔥', '⭐ 💄 🖤'].map(combo => (
              <QuickCopyChip key={combo} text={combo} />
            ))}
          </div>
        </section>

        {/* Section 2: Cómo crear tu propia combinación */}
        <section className="prose-card">
          <h2>Cómo crear tu propia combinación de emojis aesthetic</h2>
          <p>
            No necesitas memorizar cientos de combinaciones. Puedes construir una a partir de una idea sencilla.
          </p>

          <h3>Elige una estética</h3>
          <p>
            Empieza preguntándote qué sensación quieres crear.
          </p>
          <p>
            ¿Quieres algo romántico? Prueba: <code>🎀 💌 🌷</code>.
          </p>
          <p>
            ¿Quieres algo relacionado con la noche? Prueba: <code>🌙 ☁️ ✨</code>.
          </p>
          <p>
            ¿Buscas naturaleza? Prueba: <code>🌿 🍄 🌼</code>.
          </p>
          <p>
            Elegir primero una dirección reduce la posibilidad de terminar con una mezcla aleatoria.
          </p>

          <h3>Mantén una idea visual</h3>
          <p>
            Los elementos no tienen que ser idénticos, pero deberían tener alguna relación visual o temática.
          </p>
          <p>
            Por ejemplo, <code>🌙 ✨ 🪐</code> funciona como una pequeña escena celestial. En cambio, mezclar elementos sin relación puede hacer que la intención sea menos clara.
          </p>
          <p>
            Puedes relacionarlos mediante un color aproximado, una temática, una emoción, una estación, un ambiente o un uso concreto. No existe una fórmula universal. El objetivo es que la combinación tenga sentido para el resultado que quieres crear.
          </p>

          <h3>Añade símbolos solo cuando ayuden</h3>
          <p>
            Los símbolos decorativos pueden cambiar mucho el aspecto de una combinación.
          </p>
          <p>
            Por ejemplo, <code>🎀 🤍</code> puede convertirse en <code>୨୧ 🎀 🤍 ୨୧</code> o <code>⋆ 🎀 🤍 ✦</code>. Pero añadir muchos caracteres decorativos puede hacer que el resultado sea difícil de leer.
          </p>
          <p>
            Nuestro generador permite cambiar entre Solo emojis y Emojis + símbolos para que puedas comparar las dos versiones.
          </p>

          <h3>Compara y copia</h3>
          <p>
            Genera varias opciones antes de elegir. Si una combinación casi te gusta, no necesitas empezar desde cero. Pulsa Personalizar, elimina el elemento que no encaje y añade otro desde la paleta. Cuando el resultado esté listo, pulsa Copiar combinación.
          </p>
        </section>

        {/* Section 3: Emojis aesthetic por color */}
        <section className="prose-card">
          <h2>Emojis aesthetic por color</h2>
          <p>
            El color percibido puede ayudarte a mantener una composición visual consistente. Sin embargo, recuerda que el diseño exacto de un emoji puede variar entre plataformas.
          </p>

          <h3>Rosa</h3>
          <p>
            Prueba elementos como: 🎀 🩷 🌸 🌷 🍓 🦩 💕 💗
          </p>
          <p>
            Combinaciones: <code>🎀 🩷 🌸</code>, <code>🍓 🎀 🌷</code>, <code>🩰 🌸 🩷</code>
          </p>

          <h3>Blanco</h3>
          <p>
            Para una apariencia clara o suave puedes explorar: 🤍 ☁️ 🕊️ 🦢 🫧 🪽
          </p>
          <p>
            Combinaciones: <code>🤍 🦢 ☁️</code>, <code>🕊️ 🤍 🫧</code>, <code>☁️ 🪽 🤍</code>
          </p>

          <h3>Azul</h3>
          <p>
            Algunas opciones relacionadas visualmente con azul, agua o cielo son: 💙 🌊 🫐 🐬 🌀 🧊
          </p>
          <p>
            Combinaciones: <code>🌊 🐬 💙</code>, <code>🫐 🧊 💙</code>, <code>💙 🫧 🌊</code>
          </p>

          <h3>Negro</h3>
          <p>
            Para una composición oscura: 🖤 🌑 🦇 🕷️ 🥀 ⛓️
          </p>
          <p>
            Combinaciones: <code>🖤 🥀 🌙</code>, <code>🌑 🦇 🖤</code>, <code>⛓️ 🖤 🥀</code>
          </p>

          <h3>Verde</h3>
          <p>
            Para naturaleza y ambientes orgánicos: 🌿 🍃 🍀 🌱 🐢 🍵
          </p>
          <p>
            Combinaciones: <code>🌿 🍵 🍃</code>, <code>🍀 🌱 🐢</code>, <code>🍃 🌿 ☁️</code>
          </p>

          <h3>Morado y lila</h3>
          <p>
            Los tonos morados y lilas pueden combinarse con elementos nocturnos, flores o detalles brillantes para conseguir una apariencia suave o misteriosa.
          </p>
          <p>
            Emojis: 💜 🪻 🔮 🍇 🦄
          </p>
          <p className="mb-2">Combinaciones:</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-3">
            {['💜 🌙 ✨', '🪻 ☁️ 🤍', '🍇 💜 ⋆'].map(combo => (
              <QuickCopyChip key={combo} text={combo} />
            ))}
          </div>
          <p>
            Los colores visibles pueden cambiar ligeramente según el diseño utilizado por cada plataforma.
          </p>
        </section>

        {/* Section 3b: Combinaciones por temporada */}
        <section className="prose-card">
          <h2>Combinaciones de emojis aesthetic por temporada</h2>
          <p>
            También puedes elegir emojis según la época del año o el ambiente de una publicación. Las flores funcionan bien para la primavera, mientras que las hojas y el café pueden crear una apariencia otoñal.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-3">
            {[
              { title: 'Primavera', combos: ['🌷 🐝 🌸', '🦋 🌱 ☀️', '🌼 🐰 🍃'] },
              { title: 'Verano', combos: ['🍉 🌞 🐚', '🏝️ 🥥 🌊', '🕶️ 🍓 ☀️'] },
              { title: 'Otoño', combos: ['🍁 ☕ 📖', '🍂 🕯️ 🤎', '🧣 🍄 🌰'] },
              { title: 'Invierno', combos: ['❄️ ☕ 🤍', '⛄ 🧣 🩵', '🌨️ 🧤 ✨'] },
            ].map(season => (
              <div key={season.title} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="text-sm font-bold text-slate-900 mt-0 mb-2">{season.title}</h3>
                <div className="flex flex-col gap-2">
                  {season.combos.map(combo => (
                    <QuickCopyChip key={combo} text={combo} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Diferencia entre emojis y símbolos */}
        <section className="prose-card">
          <h2>Emojis y símbolos aesthetic: cuál es la diferencia</h2>
          <p>
            En internet es común encontrar emojis y símbolos decorativos mezclados bajo la misma etiqueta &quot;aesthetic&quot;, pero técnicamente no son siempre el mismo tipo de elemento.
          </p>
          <p>
            Ejemplos de emojis: <code>🎀 🌙 🦋 🧸 🌸</code>
          </p>
          <p>
            Ejemplos de símbolos decorativos: <code>♡ ✦ ⋆ ୨୧</code>
          </p>
          <p>
            También existen kaomoji y composiciones de caracteres, que forman otra categoría de expresión visual.
          </p>
          <p>
            Esta diferencia importa porque cada tipo de carácter puede representarse de manera distinta. Por eso nuestra herramienta separa Emojis y Símbolos dentro del editor. Puedes combinarlos cuando quieras, pero no necesitamos llamarlos a todos emojis.
          </p>

          <h3>Kaomoji y emoticones aesthetic para copiar</h3>
          <p>
            Además de los emojis de colores, puedes decorar tus mensajes con kaomoji. Son expresiones creadas mediante caracteres de texto que representan caras, emociones o pequeños dibujos.
          </p>
          <p className="mb-2">Algunas opciones son:</p>
          <div className="flex flex-wrap gap-2 my-3">
            {['(˶ᵔ ᵕ ᵔ˶)', '(｡•́‿•̀｡)', '(◕‿◕) ♡', '(˘ᵕ˘) ✧', 'ʕ•ᴥ•ʔ'].map(kaomoji => (
              <QuickCopyChip key={kaomoji} text={kaomoji} />
            ))}
          </div>
          <p>
            Puedes utilizar un kaomoji junto a un emoji, por ejemplo: <code>(˶ᵔ ᵕ ᵔ˶) 🌷</code>, o combinar caracteres como <code>♡</code>, <code>⋆</code> y <code>✦</code> para decorar una frase.
          </p>
          <p>
            Para explorar más adornos de texto, visita nuestra colección de{' '}
            <Link href="/simbolos/aesthetic/" className="text-indigo-600 hover:underline font-semibold">
              símbolos aesthetic
            </Link>
            .
          </p>
        </section>

        {/* Section 5: Emojis aesthetic para Instagram, TikTok y WhatsApp */}
        <section className="prose-card">
          <h2>Emojis aesthetic para Instagram, TikTok y WhatsApp</h2>
          <p>
            Una combinación de emojis puede ayudarte a expresar el estilo de tu perfil sin llenar toda la pantalla de caracteres. Elige elementos que tengan relación con el contenido que publicas y deja espacio suficiente para que el texto sea fácil de leer.
          </p>

          <h3>Emojis aesthetic para bio de Instagram</h3>
          <p>
            Puedes colocar una combinación al principio o al final de tu biografía de Instagram. También puedes utilizar un emoji diferente para separar tus intereses, actividades o frases favoritas.
          </p>
          <p>
            Aquí tienes algunas ideas de biografías aesthetic listas para copiar y personalizar.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-3">
            <BioCopyCard
              title="Coquette"
              bio={'୨୧ 🌷 pequeños momentos\n🎀 creando recuerdos\n🤍 flores y días tranquilos'}
            />
            <BioCopyCard
              title="Minimalista"
              bio={'☁️ viviendo a mi ritmo\n⋆ menos ruido, más calma'}
            />
            <BioCopyCard
              title="Creativa"
              bio={'🎧 ideas y creatividad\n📸 momentos de mi vida\n✨ siempre aprendiendo'}
            />
            <BioCopyCard
              title="Naturaleza"
              bio={'🌿 días al aire libre\n🌻 disfrutando lo sencillo\n🐚 buscando nuevos caminos'}
            />
            <BioCopyCard
              title="Dark academia"
              bio={'📚 historias por descubrir\n☕ café y páginas\n🕯️ noches de lectura'}
            />
          </div>
          <p>
            Si también quieres cambiar la apariencia de las palabras de tu perfil, utiliza nuestro generador de{' '}
            <Link href="/letras-para-instagram/letras-para-bio/" className="text-indigo-600 hover:underline font-semibold">
              letras para bio de Instagram
            </Link>
            .
          </p>

          <h3>Emojis aesthetic para TikTok</h3>
          <p>
            Utiliza combinaciones relacionadas con la temática de tus videos. Por ejemplo, una cuenta de fotografía puede utilizar 📸 ✨ 🌙, mientras que una cuenta de moda puede probar 🎀 🪞 🩰.
          </p>
          <p className="mb-2">Ideas listas para copiar:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3">
            {[
              '🎬 ✨ creando historias',
              '🎧 ⋆ nuevos videos',
              '📸 🌷 momentos favoritos',
              '🪩 💿 vibes retro',
            ].map(idea => (
              <QuickCopyChip key={idea} text={idea} />
            ))}
          </div>
          <p>
            Recuerda que el nombre de perfil y el nombre de usuario no siempre admiten los mismos caracteres.
          </p>

          <h3>Emojis aesthetic para WhatsApp</h3>
          <p>
            Los emojis aesthetic también pueden utilizarse para decorar estados, mensajes y nombres de contactos.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3">
            {[
              '🌙 ☁️ buenas noches',
              '🌻 ☀️ un nuevo día',
              '🍃 🤍 un momento de calma',
              '🎀 ✨ pequeños detalles',
            ].map(idea => (
              <QuickCopyChip key={idea} text={idea} />
            ))}
          </div>
          <p>
            Puedes copiar cualquiera de estas frases o sustituir el texto por tus propias palabras.
          </p>

          <h3>Captions</h3>
          <p>
            Una combinación puede ayudar a reforzar el ambiente de una publicación.
          </p>
          <ul>
            <li>Una foto de playa podría utilizar: <code>🐚 🌊 🫧</code></li>
            <li>Una publicación nocturna: <code>🌙 ✨ ☁️</code></li>
            <li>Una foto de flores: <code>🌷 🦋 🌸</code></li>
          </ul>
          <p>
            Elige la combinación a partir del contenido de la publicación en lugar de añadir emojis únicamente porque están de moda.
          </p>

          <h3>Mensajes y perfiles</h3>
          <p>
            También puedes utilizar combinaciones pequeñas en mensajes, estados o perfiles cuando el campo correspondiente admita esos caracteres.
          </p>
          <p>
            Por ejemplo: <code>Buenas noches 🌙 ☁️ ✨</code> o <code>Nuevo comienzo 🌿 🤍 ✨</code>. No asumimos que cada combinación tendrá exactamente la misma apariencia o será admitida de la misma forma en todas las aplicaciones.
          </p>
        </section>

        {/* Section 6: Diferencias de visualización */}
        <section className="prose-card">
          <h2>Por qué algunos emojis o símbolos pueden verse diferentes</h2>
          <p>
            Los emojis se basan en caracteres o secuencias definidos dentro del ecosistema Unicode, pero su diseño visual puede variar entre plataformas.
          </p>
          <p>
            Por eso 🎀 puede tener pequeños cambios visuales entre distintos sistemas como iOS, Android, Windows o navegadores web.
          </p>
          <p>
            Los símbolos de texto funcionan de otra manera. Su apariencia depende de la fuente y del soporte disponible en el dispositivo o aplicación. Esto significa que una combinación puede verse ligeramente diferente después de pegarla. Si la apariencia exacta es importante, comprueba el resultado en la aplicación donde vas a utilizarlo.
          </p>
          <p>
            Algunos caracteres pueden mostrarse como un emoji de color o como un símbolo de texto.{' '}
            <a
              href="https://unicode.org/faq/emoji_dingbats.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline font-semibold"
            >
              Unicode
            </a>{' '}
            utiliza selectores de variación para solicitar determinadas formas de presentación. Por ejemplo, ☀ y ☀️ pueden tener una apariencia diferente según la aplicación o el dispositivo.
          </p>
          <p>
            Si un emoji se muestra como un cuadro vacío, prueba a actualizar tu dispositivo o elige un emoji más conocido. Para una biografía que debe verse correctamente en distintos móviles, utiliza combinaciones sencillas y comprueba su apariencia antes de guardar los cambios.
          </p>
          <p>
            No elimines los selectores de variación ni los caracteres invisibles que forman parte de una secuencia de emoji válida al copiar o editar una combinación.
          </p>
        </section>

        {/* Section 7: Solución de problemas */}
        <section className="prose-card">
          <h2>Qué hacer si un símbolo aesthetic no se muestra correctamente</h2>
          <p>
            Si aparece un cuadro vacío, un carácter extraño o una representación inesperada, puede existir un problema de soporte en la fuente, aplicación o sistema utilizado.
          </p>
          <p>
            Prueba estas opciones:
          </p>
          <ul>
            <li>Elimina únicamente el símbolo que causa el problema.</li>
            <li>Sustitúyelo por una alternativa más sencilla.</li>
            <li>Utiliza la opción Solo emojis.</li>
            <li>Comprueba el resultado directamente en la aplicación de destino.</li>
          </ul>
          <p>
            No hace falta eliminar toda la combinación porque un único carácter no funcione como esperabas.
          </p>
        </section>

        {/* Section 8: FAQs */}
        <section className="prose-card">
          <h2>Preguntas frecuentes</h2>

          <div className="space-y-3 my-2">
            {[
              {
                q: '¿Qué son los emojis aesthetic?',
                a: 'Son emojis y combinaciones decorativas elegidos por su apariencia, color o temática. Algunos ejemplos son 🎀🌷🤍, 🌙✨🪐 y 🖤🥀🌑. Se utilizan para personalizar biografías, publicaciones, perfiles y mensajes.',
              },
              {
                q: '¿Cómo copiar y pegar emojis aesthetic?',
                a: 'Elige una combinación del generador y pulsa Copiar. Después abre la aplicación donde quieres utilizarla, mantén pulsado el campo de texto y selecciona Pegar.',
              },
              {
                q: '¿Cómo crear mi propia combinación de emojis aesthetic?',
                a: 'Selecciona una estética y un tamaño en el generador. Pulsa Personalizar para añadir, eliminar o reorganizar los emojis y símbolos. Cuando estés conforme con el resultado, copia la combinación.',
              },
              {
                q: '¿Puedo usar emojis aesthetic en mi nombre de usuario de Instagram?',
                a: 'No todos los campos de Instagram admiten emojis. Normalmente puedes utilizarlos en la biografía, las publicaciones y el nombre para mostrar, pero el nombre de usuario tiene restricciones adicionales. Comprueba el campo antes de guardar.',
              },
              {
                q: '¿Los emojis aesthetic se ven igual en iPhone y Android?',
                a: 'No necesariamente. Aunque se copie el mismo carácter Unicode, Apple, Google y otros fabricantes pueden representarlo con diseños diferentes.',
              },
              {
                q: '¿Qué emojis aesthetic puedo combinar con corazones?',
                a: 'Puedes combinar corazones blancos con nubes y palomas, como 🤍☁️🕊️, o corazones rosas con flores y lazos, como 🩷🌷🎀. Para una estética oscura, prueba 🖤🌙🥀.',
              },
              {
                q: '¿Cuáles son buenos emojis aesthetic?',
                a: 'Depende de la estética que busques. 🎀, 🤍 y 🩰 pueden encajar con una composición coquette, mientras que 🌙, ✨ y 🪐 funcionan mejor para una temática celestial. No existe una lista universal que sea aesthetic en todos los contextos.',
              },
              {
                q: '¿Qué emojis aesthetic puedo usar para Instagram?',
                a: 'Puedes utilizar combinaciones cortas relacionadas con el tono de tu perfil o publicación. Antes de dejar una bio definitiva, comprueba cómo aparece el resultado en Instagram y en el dispositivo que utilizas.',
              },
              {
                q: '¿Cuál es la diferencia entre un emoji aesthetic y un símbolo aesthetic?',
                a: 'Un emoji como 🎀 o 🌙 utiliza una representación emoji. Un símbolo decorativo como ♡, ✦ o ⋆ es un carácter de texto. Pueden combinarse visualmente, pero no son exactamente lo mismo.',
              },
              {
                q: '¿Por qué mi combinación se ve diferente después de pegarla?',
                a: 'El diseño de los emojis puede variar entre plataformas y la representación de determinados símbolos depende de las fuentes y del soporte del sistema.',
              },
              {
                q: '¿Cuántos emojis debería usar en una combinación?',
                a: 'No existe una cantidad obligatoria. Para una composición pequeña puedes empezar con dos o tres elementos y añadir más únicamente si mejoran el resultado. El generador permite comparar diferentes tamaños.',
              },
              {
                q: '¿Los emojis aesthetic funcionan en todas las aplicaciones?',
                a: 'No se debe asumir compatibilidad universal. El soporte y la apariencia dependen de la aplicación, sistema operativo, fuente y versión utilizada.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="font-bold text-slate-900 text-sm m-0 mb-1 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-pink-100 text-pink-700 flex items-center justify-center text-xs font-black shrink-0">?</span>
                  {faq.q}
                </h3>
                <p className="text-slate-600 text-xs pl-7 m-0">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 9: Final CTA */}
        <section className="prose-card">
          <h2>Crea una combinación que encaje con tu estilo</h2>
          <p>
            Una combinación aesthetic funciona mejor cuando sus elementos tienen una relación visual o temática. Empieza por una estética, genera varias opciones y personaliza la que más se acerque al resultado que quieres.
          </p>
          <p>
            No necesitas utilizar muchos elementos para conseguir un aspecto reconocible. Elige una dirección clara, comprueba cómo se ve donde vas a publicarla y copia la versión que mejor encaje con tu perfil, mensaje o contenido.
          </p>
          <p>
            Si además buscas explorar la biblioteca completa de emojis estándar organizados por categorías y emociones, visita nuestro <Link href="/emojis/" className="text-indigo-600 hover:underline font-semibold">buscador de emojis general</Link>.
          </p>
        </section>
      </article>
    </main>
  );
}
