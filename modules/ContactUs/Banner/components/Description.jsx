import React from "react";

const Description = ({ description }) => {
  return (
    <div className="text-sm w-full text-white font-thin md:leading-7 md:max-w-[550px] md:whitespace-pre">
      {description?.map((line, index) => (
        <React.Fragment key={index}>
          {line} <br />
        </React.Fragment>
      ))}
    </div>
  );
};

export default Description;
