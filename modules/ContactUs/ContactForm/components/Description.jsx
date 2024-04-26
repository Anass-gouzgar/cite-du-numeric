import React from "react";

const Description = ({ description }) => {
  return (
    <div className="text-sm md:max-w-[430px] md:text-center text-white w-full font-light leading-7 ">

      { description }
    </div>
  );
};

export default Description;
