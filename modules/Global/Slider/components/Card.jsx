import Image from "next/image";

const Card = ({ name, description, profile, role, company, companyLogo  }) => {
  return (
    <div className=" mx-auto max-w-[450px] rounded-[30px] w-fullg h-full bg-white flex flex-col p-7 gap-y-1 text-center  ">
      <div className="bg-neutral-300 rounded-full mx-auto flex h-16 w-16 mb-2 items-center justify-center ">
        {/* <Image
          src={profile}
          alt="Profile"
          className="object-cover rounded-full "
        /> */}
      </div>

      <p className="text-xs px-4t font-600 text-center text-black">
        {description}
      </p>
      <h1 className="text-xs mb-3 font-600 text-black">
        {name},{" "}
        <span className="text-xs font-300 text-black">
          {role}, {company}
        </span>
      </h1>
      <div className="flefx justify-ceenter mx-auto w-10 h-6 ">
        <Image
          src={companyLogo}
          alt="company logo"
          className=" object-cover w-full h-full"
        />
      </div>
    </div>
  );
};

export default Card;
