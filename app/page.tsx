import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { getResumeData } from "@/controllers/resumeController";

export default async function Home() {
  const data = await getResumeData();

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero 
        name={data.personalInfo.name}
        summary={data.personalInfo.summary}
        email={data.personalInfo.email}
      />
      <Experience experiences={data.experience} />
      <Projects projects={data.projects} />
      <Skills skills={data.skills} />
      <Education education={data.education} />
    </div>
  );
} 