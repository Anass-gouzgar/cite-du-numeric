import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-Midnight-Slate text-white flex flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-Calm-Azure text-sm">Erreur 404</p>
      <h1 className="text-3xl font-semibold">Cette page n&apos;existe pas.</h1>
      <Link
        href="/"
        className="flex justify-center items-center w-[200px] h-[50px] bg-Calm-Azure border-2 border-Calm-Azure rounded-br-4xl rounded-bl-[4px] rounded-tl-4xl rounded-tr-[4px] text-sm text-white hover:bg-transparent hover:text-Calm-Azure duration-300"
      >
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
