import Image from "next/image";

const Card = ({ name, description, profile, role, company, companyLogo  }) => {
  return (
    <div className=" mx-auto w-[450px] rounded-[30px] w-fulle h-full bg-white flex flex-col p-7 gap-y-1 text-center  ">
      <div className="mx-auto flex h-16 w-16 mb-2 border-4 border-white items-center justify-center rounded-full ">
        <Image
          src={profile}
          alt="Profile"
          className="object-cover rounded-full w-full h-full"
        />
      </div>

      <p className="text-xs px-4t font-600 text-center text-black">
        {description}
      </p>
      <h1 className="text-xs mb-3 font-600 text-black">
        {name},{" "}
        <span className="text-xs text-black/50">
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
