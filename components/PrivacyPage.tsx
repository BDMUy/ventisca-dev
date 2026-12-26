import Link from "next/link";
import { getWhatsAppLink, siteConfig } from "@/data/config";
import { dictionaries } from "@/content";
import { homePath, type Locale } from "@/lib/i18n";

// Texto de privacidad en los dos idiomas. El responsable de los datos va con
// nombre y apellido: la Ley 18.331 pide identificarlo.
const copy = {
  es: {
    title: "Privacidad",
    updated: "Actualizado en diciembre de 2026.",
    home: "Volver al inicio",
    homeAria: "Ventisca, volver al inicio",
    sections: [
      { title: "Quién es responsable", text: `${siteConfig.legalName}, que trabaja como ${siteConfig.name} desde ${siteConfig.about.location}. Para cualquier consulta sobre tus datos, el contacto es por` },
      {
        title: "Qué datos recibo",
        text: "Si usás el formulario por email: tu nombre, tu email, el mensaje que escribís y desde qué sitio o campaña llegaste, si el navegador lo informa. Si elegís WhatsApp, el mensaje se envía desde tu propia app y recibo lo mismo que en cualquier chat. Para frenar envíos automáticos, el servidor usa tu dirección IP para contar los envíos seguidos; no queda guardada en ninguna base de datos.",
      },
      { title: "Para qué los uso", text: "Solo para responder y, si avanzamos, para preparar una propuesta. No los vendo, no los cedo y no los sumo a listas de correo." },
      {
        title: "Dónde se guardan",
        text: "Los mensajes del formulario se envían con Resend, un servicio de correo, y llegan a mi casilla. El sitio está alojado en Vercel. Ambos pueden procesar los datos fuera de Uruguay.",
      },
      {
        title: "Medición de visitas",
        text: "Uso Vercel Web Analytics para saber cuántas personas visitan el sitio y qué secciones usan, y Vercel Speed Insights para medir cuánto tarda en cargar. No usan cookies ni identifican a nadie en particular. En los clics de contacto también cuento qué tipo de proyecto se eligió y desde qué sitio o campaña llegó la visita; ese origen queda en el navegador solo hasta que se cierra la pestaña.",
      },
      {
        title: "Tus derechos",
        text: "En cualquier momento se puede pedir ver, corregir o borrar los datos enviados, según la Ley 18.331 de Protección de Datos Personales de Uruguay.",
      },
    ],
    or: "o a",
  },
  en: {
    title: "Privacy",
    updated: "Updated December 2026.",
    home: "Back to home",
    homeAria: "Ventisca, back to home",
    sections: [
      { title: "Who is responsible", text: `${siteConfig.legalName}, working as ${siteConfig.name} from Montevideo, Uruguay. For any question about your data, reach me on` },
      {
        title: "What data I receive",
        text: "If you use the email form: your name, your email, the message you write and which site or campaign you came from, if the browser shares it. If you choose WhatsApp, you send the message from your own app and I receive it like any other chat. To stop automated submissions, the server uses your IP address to count consecutive messages; it isn't stored in any database.",
      },
      { title: "What I use it for", text: "Only to reply and, if we move forward, to prepare a proposal. I don't sell it, share it or add you to mailing lists." },
      {
        title: "Where it's stored",
        text: "Form messages are sent through Resend, an email service, and land in my inbox. The site is hosted on Vercel. Both may process data outside Uruguay.",
      },
      {
        title: "Visitor analytics",
        text: "I use Vercel Web Analytics to see how many people visit the site and which sections they use, and Vercel Speed Insights to measure how fast it loads. Neither uses cookies or identifies anyone. For contact clicks I also count the type of project chosen and which site or campaign the visit came from; that origin stays in the browser only until the tab is closed.",
      },
      {
        title: "Your rights",
        text: "You can ask at any time to see, correct or delete the data you sent, under Uruguay's Personal Data Protection Law 18.331.",
      },
    ],
    or: "or at",
  },
} as const;

export default function PrivacyPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [responsible, ...rest] = t.sections;
  return (
    <main className="container-site max-w-3xl py-section text-fg">
      <Link href={homePath[locale]} className="inline-block" aria-label={t.homeAria}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="h-9 w-auto light:hidden" src="/logo-ventisca.svg" alt="" width={463} height={100} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hidden h-9 w-auto light:block" src="/logo-ventisca-claro.svg" alt="" width={463} height={100} />
      </Link>

      <h1 className="mt-14 text-h1">{t.title}</h1>
      <p className="mt-4 text-fg-muted">{t.updated}</p>

      <div className="mt-10 space-y-8 text-body-lg [&_h2]:font-display [&_h2]:text-h5 [&_p]:mt-3 [&_p]:text-fg-muted">
        <section>
          <h2>{responsible.title}</h2>
          <p>
            {responsible.text}{" "}
            <a className="text-link" href={getWhatsAppLink(dictionaries[locale].contact.whatsappMessage)} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            {siteConfig.contact.email ? (
              <>
                {" "}
                {t.or}{" "}
                <a className="text-link" href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </>
            ) : null}
            .
          </p>
        </section>
        {rest.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </div>

      <Link href={homePath[locale]} className="btn btn-primary mt-14">
        {t.home}
      </Link>
    </main>
  );
}
