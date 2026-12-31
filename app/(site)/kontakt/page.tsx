import { buildMetadata } from "@/lib/metadata";
import { CallButtons } from "@/components/CallButtons";
import { ContactForm } from "@/components/contact/ContactForm";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL, SITE_URL } from "@/lib/constants";

export const metadata = buildMetadata({
  title: "Kontakt",
  description: `Kontaktirajte Marinu: poziv ili SMS na ${PHONE_DISPLAY}, ili pošaljite poruku preko forme.`,
  url: `${SITE_URL}/kontakt`,
  image: "/slike/jazavac-suma.webp",
});

export default function ContactPage() {
  return (
    <main className="container-x py-12 md:py-16">
      <h1 className="text-center text-4xl font-bold sm:text-5xl">Kontakt</h1>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-bark-soft">
        Imate pitanje? Pošaljite poruku, pozovite ili pošaljite SMS.
      </p>

      <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
        <div className="rounded-3xl bg-parchment p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Marina</h2>
          <p className="mt-4">
            Telefon:{" "}
            <a href={`tel:${PHONE_TEL}`} className="font-bold text-forest">
              {PHONE_DISPLAY}
            </a>
          </p>
          <p className="mt-2 break-words">
            Email:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold text-forest">
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="mt-2 break-words">
            Instagram:{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-forest">
              {INSTAGRAM_HANDLE}
            </a>
          </p>
          <p className="mt-4 text-bark-soft">
            Slanje brzom poštom na kućnu adresu, plaćanje pouzećem.
          </p>
          <CallButtons className="mt-6" />
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-bark/5 sm:p-8">
          <h2 className="mb-5 text-2xl font-bold">Pošaljite poruku</h2>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
