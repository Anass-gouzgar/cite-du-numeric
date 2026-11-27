import Image from "next/image";

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

const shape = "w-full aspect-square rounded-b-xl rounded-tl-xl rounded-tr-[30%]";

const Card = ({ name, role, photo }) => {
  return (
    <figure className="flex flex-col gap-3 text-white">
      {photo ? (
        <Image src={photo} className={`${shape} object-cover`} width={400} height={400} alt={name} />
      ) : (
        <div
          aria-hidden
          className={`${shape} flex items-center justify-center bg-gradient-to-br from-Twilight-Azure to-Calm-Azure text-4xl font-semibold`}
        >
          {initials(name)}
        </div>
      )}
      <figcaption>
        <p className="font-medium">{name}</p>
        {role && <p className="text-sm text-white/70">{role}</p>}
      </figcaption>
    </figure>
  );
};

export default Card;
