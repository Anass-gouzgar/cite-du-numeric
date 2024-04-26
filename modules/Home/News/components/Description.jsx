import React from "react";

const Description = ({ description }) => {
  return (
    <div className="text-sm text-white md:text-center font-light mt-6 md:max-w-[700px] mx-auto">
      {description}
    </div>
  );
};

export default Description;
