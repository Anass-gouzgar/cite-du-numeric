export default function Button({ href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-[200px] h-[50px] bg-transparent border-2 border-white/70 group-hover:border-white rounded-br-4xl rounded-bl-[4px] rounded-tl-4xl rounded-tr-[4px] text-sm text-white/80 group-hover:text-white hover:bg-Calm-Azure duration-300"
    >
      En savoir plus
    </a>
  );
}
