import React from "react";

const Description = ({ description }) => {
  return (
    <div className="text-sm text-white font-light leading-7 md:max-w-[550px]">
      {description?.map((line, index) => (
        <React.Fragment key={index}>
          {line} <br />
        </React.Fragment>
      ))}
    </div>
  );
};

export default Description;
