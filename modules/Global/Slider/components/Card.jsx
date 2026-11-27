import Image from "next/image";

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

const Card = ({ name, quote, photo, role, company }) => {
  return (
    <figure className="mx-auto max-w-[450px] rounded-[30px] h-full bg-white flex flex-col p-7 gap-y-3 text-center">
      <div className="bg-neutral-200 rounded-full mx-auto flex size-16 items-center justify-center overflow-hidden text-Midnight-Slate font-semibold">
        {photo ? (
          <Image src={photo} alt={name} width={64} height={64} className="object-cover size-full" />
        ) : (
          <span aria-hidden>{initials(name)}</span>
        )}
      </div>
      <blockquote className="text-sm text-black">« {quote} »</blockquote>
      <figcaption className="text-xs font-600 text-black">
        {name}
        {(role || company) && <span className="font-300">, {[role, company].filter(Boolean).join(", ")}</span>}
      </figcaption>
    </figure>
  );
};

export default Card;
