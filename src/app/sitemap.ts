import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/conversor-de-letras/",
    "/conversor-de-letras/letras-para-copiar-y-pegar/",
    "/conversor-de-letras/como-cambiar-las-letras/",
    "/conversor-de-letras/texto-con-estilos/",
    "/letras-cursivas/",
    "/letras-cursivas/abecedario-cursivo/",
    "/letras-cursivas/letras-cursivas-para-copiar-y-pegar/",
    "/letras-cursivas/letras-cursivas-elegantes/",
    "/letras-para-instagram/",
    "/letras-para-instagram/letras-para-bio/",
    "/letras-para-instagram/letras-para-nombres/",
    "/letras-para-instagram/simbolos-para-instagram/",
    "/letras-para-instagram/letras-cursivas-para-instagram/",
    "/nombres-para-free-fire/",
    "/nombres-para-free-fire/nombres-insanos/",
    "/nombres-para-free-fire/apodos/",
    "/nombres-para-free-fire/clanes/",
    "/nombres-para-free-fire/simbolos/",
    "/attitude-free-fire-nicknames/",
    "/nombres-para-juegos/",
    "/nombres-para-juegos/apodos/",
    "/nombres-para-juegos/nicks/",
    "/nombres-para-juegos/nombres-para-clanes/",
    "/nombres-para-juegos/nombres-chidos/",
    "/simbolos/",
    "/simbolos/aesthetic/",
    "/simbolos/bonitos/",
    "/simbolos/especiales/",
    "/emojis/",
    "/emojis/para-copiar-y-pegar/",
    "/emojis/aesthetic/",
    "/emojis/bonitos/",
    "/letras-goticas/",
    "/letras-aesthetic/",
    "/letras-burbuja/",
    "/letras-negritas/",
    "/letras-pequenas/",
    "/letras-pequenas/letras-pequenas-arriba/",
    "/tipos-de-letras/modelos-de-letras/",
    "/letras-manuscritas/",
    "/letras-graffiti/",
    "/letras-para-tiktok/",
    "/letras-para-whatsapp/",
    "/letras-para-facebook/",
    "/letras-para-discord/",
    "/texto-invisible/",
    "/texto-invisible/espacio-en-blanco/",
    "/texto-invisible/caracter-invisible/",
    "/sobre-nosotros/",
    "/como-funcionan-nuestras-herramientas/",
    "/contacto/",
    "/accesibilidad/",
    "/politica-de-privacidad/",
    "/politica-de-cookies/",
    "/terminos-y-condiciones/",
    "/descargo-de-responsabilidad/",
    "/publicidad/",
    "/derechos-de-autor/",
  ];

  return routes.map((route) => {
    let priority = 0.4;
    let changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly";

    if (route === "/") {
      priority = 1.0;
      changeFrequency = "weekly";
    } else if (
      route === "/conversor-de-letras/" ||
      route === "/letras-cursivas/" ||
      route === "/letras-para-instagram/" ||
      route === "/nombres-para-free-fire/" ||
      route === "/attitude-free-fire-nicknames/" ||
      route === "/nombres-para-juegos/" ||
      route === "/nombres-para-juegos/apodos/" ||
      route === "/nombres-para-juegos/nicks/" ||
      route === "/nombres-para-juegos/nombres-para-clanes/" ||
      route === "/nombres-para-juegos/nombres-chidos/" ||
      route === "/simbolos/" ||
      route === "/emojis/" ||
      route === "/letras-goticas/" ||
      route === "/letras-aesthetic/" ||
      route === "/letras-burbuja/" ||
      route === "/letras-negritas/" ||
      route === "/letras-pequenas/" ||
      route === "/letras-manuscritas/" ||
      route === "/letras-para-tiktok/" ||
      route === "/letras-para-whatsapp/" ||
      route === "/letras-para-facebook/" ||
      route === "/letras-para-discord/" ||
      route === "/texto-invisible/"
    ) {
      priority = 0.9;
      changeFrequency = "weekly";
    } else if (
      route.startsWith("/conversor-de-letras/") ||
      route.startsWith("/letras-cursivas/") ||
      route.startsWith("/letras-pequenas/") ||
      route.startsWith("/tipos-de-letras/") ||
      route.startsWith("/letras-para-instagram/") ||
      route.startsWith("/simbolos/") ||
      route.startsWith("/emojis/") ||
      route.startsWith("/nombres-para-free-fire/") ||
      route.startsWith("/nombres-para-juegos/")
    ) {
      priority = 0.8;
      changeFrequency = "monthly";
    } else if (route === "/sobre-nosotros/" || route === "/como-funcionan-nuestras-herramientas/" || route === "/contacto/") {
      priority = 0.5;
      changeFrequency = "monthly";
    }

    return {
      url: `${SITE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
    };
  });
}
