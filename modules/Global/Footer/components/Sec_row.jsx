import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/images/Logo/logo.svg";
import { ImFacebook } from "react-icons/im";
import { BsInstagram } from "react-icons/bs";
import { menu } from "@/content/navigation";
import { site } from "@/content/site";

const linkClass =
  "w-fit text-xs font-light text-nowrap relative before:content-[''] before:absolute before:-bottom-1 before:w-0 before:h-[1.5px] before:bg-white before:rounded-md hover:before:w-[60%] before:duration-300";

const socials = [
  { href: site.socials.instagram, label: "Instagram", Icon: BsInstagram },
  { href: site.socials.facebook, label: "Facebook", Icon: ImFacebook },
].filter((social) => social.href);

const contact = [
  site.contact.email && { label: site.contact.email, href: `mailto:${site.contact.email}` },
  site.contact.phone && { label: site.contact.phone, href: `tel:${site.contact.phone.replace(/[^+\d]/g, "")}` },
  site.contact.address && { label: site.contact.address },
].filter(Boolean);

const Sec_row = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-center gap-10 md:gap-x-40 px-6 lg:px-28 py-10 text-left">
      <div className="flex flex-col items-start gap-y-3">
        <Image src={Logo} alt="Cité du Numérique" width={130} height={100} />
        {socials.length > 0 && (
          <div className="flex gap-x-3">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon className="text-Twilight-Azure hover:scale-125 duration-300" size={20} />
              </a>
            ))}
          </div>
        )}
      </div>

      <nav aria-label="Pied de page" className="flex flex-col gap-y-1">
        <p className="text-white font-bold mb-2">Menu</p>
        <ul className="flex flex-col gap-y-2 text-white">
          {menu.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-y-1">
        <p className="text-white font-bold mb-2">Contact</p>
        <ul className="flex flex-col gap-y-2 text-white">
          {contact.length > 0 ? (
            contact.map((item) => (
              <li key={item.label} className="text-xs font-light">
                {item.href ? (
                  <a href={item.href} className="hover:underline">
                    {item.label}
                  </a>
                ) : (
                  item.label
                )}
              </li>
            ))
          ) : (
            <li>
              <Link href="/Contact" className={linkClass}>
                Formulaire de contact
              </Link>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Sec_row;
