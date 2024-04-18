import Button from "./Button";

const Card = ({ title, description, bgImage }) => {
  return (
    <div className="relative flex flex-col gap-y-2 z-50 rounded-4xl justify-center items-center mt-8 w-[300px] h-[300px] p-6">
      <div
        className="absolute inset-0 bg-cover bg-center rounded-3xl"
        style={{
          backgroundImage: `url(/images/${bgImage})`,
          filter: "brightness(70%)",
          zIndex: -1,
        }}
      />
      <div className="relative z-10 flex flex-col items-center">
        <p className="pt-20 text-white text-lg">{title}</p>
        <p className="text-white text-sm pb-6">{description}</p>
        <Button />
      </div>
    </div>
  );
};

export default Card;
