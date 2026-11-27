import React from "react";
import Aside from "./Aside";
import Form from "./Form";


const Container = () => {
  return (
    <div className="flex flex-col md:flex md:flex-row justify-center items-center md:min-h-[450px] rounded-md md:rounded-tr-[6rem] bg-white">
      <Form />
      <Aside />
    </div>
  );
};

export default Container;
