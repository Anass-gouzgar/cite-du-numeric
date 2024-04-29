const Form = () => {
  return (
    <main className="flex justify-center items-centert w-full py-7 px-8 sm:px-12 lg:col-span-7 lg:px-6 h-full xl:col-span-6 rounded-t-md md:rounded-b-md  bg-Twilight-Azure">
      <div className="max-w-xl lg:max-w-xl">
        <form action="#" className="grid grid-cols-6 gap-6 mb-[-10]">
          <div className="col-span-6 sm:col-span-3 ">
            <label
              htmlFor="FirstName"
              className="block font-extralight text-white"
            >
              Prénom
            </label>

            <input
              type="text"
              id="Prénom"
              name="Prénom"
              className="mt-1 w-full  text-sm text-white focus:bg-Twilight-Azurel shadow-sm bg-transparent border-b-2 ring-0 outline-none"
            />
          </div>

          <div className="col-span-6 sm:col-span-3">
            <label className="block font-extralight text-white">Nom</label>

            <input
              type="text"
              id="Nom"
              name="Nom"
              className="mt-1 w-full text-sm text-white bg-transparent border-b-2 ring-0 outline-none"
            />
          </div>

          <div className="col-span-6 sm:col-span-3">
            <label className="block font-extralight text-white">
              Email
            </label>

            <input
              type="Email"
              id="Email"
              name="Email"
              className="mt-1 w-full text-white text-sm bg-transparent border-b-2 ring-0 outline-none"
            />
          </div>

          <div className="col-span-6 sm:col-span-3">
            <label className="block font-extralight text-white">
              Téléphone
            </label>

            <input
              type="text"
              id="Téléphone"
              name="Téléphone"
              className="mt-1 w-full text-white text-sm bg-transparent border-b-2 ring-0 outline-none"
            />
          </div>
          <div className="col-span-6">
            <label
              htmlFor="Email"
              className="block font-extralight text-white"
            >
              Message
            </label>

            <textarea
              id="text"
              name="text"
              className="mt-1 w-full text-white text-sm bg-transparent border-b-2 ring-0 outline-none"
            />
          </div>
          {/* checkbox */}
          <div className="col-span-6 mb-5 ">
            <label className="flex gap-2">
              <input
                type="checkbox"
                id="réglementation"
                name="réglementation"
                className="peer relative size-5 mt-1 appearance-none w-5 h-3 md:w-4 max-lg:w-7 sm:w-4 sm:h-3 mx-auto border border-white checked:bg-white"
              />
              <svg
                className="absolute w-3 h-3 mt-1 mx-auto hidden peer-checked:block pointer-events-none "
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span className="text-sm font-light leading-5 text-white">
                Je certifie avec pris connaissance des réglementations
                concernant la gestion des données personnelles décrite ici.
              </span>
            </label>
          </div>

          <div className="col-span-6 sm:flex sm:items-center sm:gap-4 justify-center">
            <button className="text-center w-[200px] h-[40px] bg-Calm-Azure border-2 border-solid border-Calm-Azure rounded-br-4xl rounded-bl-[4px] rounded-tl-4xl rounded-tr-[4px] text-sm text-white hover:bg-transparent hover:text-Calm-Azure duration-300">
              Envoyer
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Form;
