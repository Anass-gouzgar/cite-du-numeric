import Header from "./Header";
import Description from "./Description";
import Button from "./Button";

const FirstRow = () => {
  return (
    <div className="footerBg h-[300px] flex flex-col justify-center px-4">
      <div className="flex flex-col gap-y-4 items-center">
        <Header title="Un projet, une question ?" />
        <Description description="Parlez-nous de votre idée. On vous dit comment on peut vous aider." />
        <Button />
      </div>
    </div>
  );
};

export default FirstRow;
