import Link from "next/link";


export default function Button({ href = "/AboutUs" }) {
  return (
    <Link
      href={href}
      className="flex justify-center items-center md:w-[200px] w-[150px] h-[50px] bg-Calm-Azure border-2 border-solid border-Calm-Azure rounded-br-4xl rounded-bl-[4px] rounded-tl-4xl rounded-tr-[4px] text-sm text-white hover:bg-transparent hover:text-Calm-Azure duration-300"
    >
      En savoir plus
    </Link>
  );
}
