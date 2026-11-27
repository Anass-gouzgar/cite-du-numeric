"use client";
import { useState } from "react";
import { site } from "@/content/site";

const inputClass =
  "mt-1 w-full text-sm text-white bg-transparent border-b-2 border-white/70 outline-none focus:border-white placeholder:text-white/50";
const labelClass = "block font-extralight text-white";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function buildMessage({ firstName, lastName, email, phone, message }) {
  return [
    `Nom : ${firstName} ${lastName}`.trim(),
    `Email : ${email}`,
    phone && `Téléphone : ${phone}`,
    "",
    message,
  ]
    .filter((line) => line !== false && line !== undefined)
    .join("\n");
}

// No server here: the form opens the visitor's email app (or WhatsApp) with the message already written,
// addressed to the contact details in content/site.js.
const Form = () => {
  const [values, setValues] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "", consent: false });
  const [status, setStatus] = useState("");
  const { email: to, whatsapp } = site.contact;

  const update = (event) => {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const validate = () => {
    if (!values.firstName.trim() || !values.message.trim()) return "Indiquez votre prénom et votre message.";
    if (!EMAIL.test(values.email.trim())) return "Vérifiez votre adresse email.";
    if (!values.consent) return "Cochez la case pour que nous puissions vous répondre.";
    return "";
  };

  const send = (channel) => {
    const error = validate();
    if (error) {
      setStatus(error);
      return;
    }
    const body = buildMessage(values);
    if (channel === "whatsapp" && whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    } else if (to) {
      window.location.href = `mailto:${to}?subject=${encodeURIComponent("Contact depuis le site")}&body=${encodeURIComponent(body)}`;
    } else {
      setStatus("Nos coordonnées ne sont pas encore en ligne. Réessayez bientôt.");
      return;
    }
    setStatus("Votre message est prêt : il ne reste plus qu'à l'envoyer.");
  };

  return (
    <div className="flex justify-center w-full py-7 px-8 sm:px-12 lg:px-6 h-full rounded-t-md md:rounded-b-md bg-Twilight-Azure">
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          send("email");
        }}
        className="max-w-xl grid grid-cols-6 gap-6"
      >
        <div className="col-span-6 sm:col-span-3">
          <label htmlFor="firstName" className={labelClass}>
            Prénom
          </label>
          <input id="firstName" name="firstName" autoComplete="given-name" required value={values.firstName} onChange={update} className={inputClass} />
        </div>

        <div className="col-span-6 sm:col-span-3">
          <label htmlFor="lastName" className={labelClass}>
            Nom
          </label>
          <input id="lastName" name="lastName" autoComplete="family-name" value={values.lastName} onChange={update} className={inputClass} />
        </div>

        <div className="col-span-6 sm:col-span-3">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required value={values.email} onChange={update} className={inputClass} />
        </div>

        <div className="col-span-6 sm:col-span-3">
          <label htmlFor="phone" className={labelClass}>
            Téléphone
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={update} className={inputClass} />
        </div>

        <div className="col-span-6">
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <textarea id="message" name="message" required rows={3} value={values.message} onChange={update} className={inputClass} />
        </div>

        <div className="col-span-6">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={update}
              className="mt-1 size-4 shrink-0 accent-white"
            />
            <span className="text-sm font-light leading-5 text-white">
              J&apos;accepte que mes informations servent uniquement à répondre à ma demande.
            </span>
          </label>
        </div>

        <div className="col-span-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="submit"
            className="w-[200px] h-[40px] bg-Calm-Azure border-2 border-Calm-Azure rounded-br-4xl rounded-bl-[4px] rounded-tl-4xl rounded-tr-[4px] text-sm text-white hover:bg-transparent duration-300"
          >
            Envoyer par email
          </button>
          {whatsapp && (
            <button
              type="button"
              onClick={() => send("whatsapp")}
              className="w-[200px] h-[40px] border-2 border-white rounded-br-4xl rounded-bl-[4px] rounded-tl-4xl rounded-tr-[4px] text-sm text-white hover:bg-white hover:text-Twilight-Azure duration-300"
            >
              Envoyer sur WhatsApp
            </button>
          )}
        </div>

        <p role="status" aria-live="polite" className="col-span-6 text-center text-sm text-white min-h-5">
          {status}
        </p>
      </form>
    </div>
  );
};

export default Form;
