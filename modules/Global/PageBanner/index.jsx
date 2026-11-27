import Description from "@/modules/AboutUs/Banner/components/Description";

// Same banner style as "Qui sommes-nous ?" and "Contact", with any background image.
export default function PageBanner({ title, lines, image }) {
  return (
    <div
      className="w-full max-w-[1450px] min-h-[420px] md:min-h-[500px] rounded-xl flex mx-auto sm:px-5 md:mt-6 px-6 md:px-0 bg-cover bg-center"
      style={{ backgroundImage: `linear-gradient(rgba(19,24,30,0.55), rgba(19,24,30,0.55)), url(${image})` }}
    >
      <div className="flex flex-col gap-y-6 mt-40 md:ml-32 md:mt-44 md:w-[60%] pb-10">
        <h1 className="text-white text-5xl font-semibold">{title}</h1>
        <Description description={lines} />
      </div>
    </div>
  );
}
