import { MdWifiCalling3, MdEmail } from "react-icons/md";
import { TiLocation } from "react-icons/ti";
import { site } from "@/content/site";

const { email, phone, address } = site.contact;

const items = [
  phone && { Icon: MdWifiCalling3, label: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}` },
  email && { Icon: MdEmail, label: email, href: `mailto:${email}` },
  address && { Icon: TiLocation, label: address },
].filter(Boolean);

const Aside = () => {
  return (
    <div className="flex flex-col w-full md:w-auto md:gap-10 h-full bg-white px-14 py-10 md:rounded-br-md md:rounded-tr-[10rem] rounded-b-md">
      <h2 className="text-xl">Coordonnées</h2>
      {items.length > 0 ? (
        <ul className="flex flex-col gap-8 mt-7">
          {items.map(({ Icon, label, href }) => (
            <li key={label} className="flex gap-5 items-center">
              <Icon aria-hidden className="size-5 shrink-0" />
              {href ? (
                <a href={href} className="text-sm hover:underline">
                  {label}
                </a>
              ) : (
                <p className="text-sm">{label}</p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm mt-7 max-w-[220px]">Écrivez-nous avec le formulaire ci-contre.</p>
      )}
    </div>
  );
};

export default Aside;
