import Header from "./components/Header";
import Description from "./components/Description";
import Card from "./components/Card";
import { site } from "@/content/site";

export default function Team() {
  return (
    <section className="w-full max-w-[1200px] flex flex-col items-center md:py-20 py-5 px-6 md:px-0">
      <div className="max-w-[500px] flex flex-col md:items-center gap-8 py-5">
        <Header title="Notre équipe" />
        <Description description="Les mentors, conseillers et créatifs qui suivent vos projets au quotidien." />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-10">
        {site.team.map((member) => (
          <Card key={member.name} name={member.name} role={member.role} photo={member.photo} />
        ))}
      </div>
    </section>
  );
}
