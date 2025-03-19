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
    <div className="min-h-screen bg-black relative">
      {/* Page-wide background effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black -z-10"></div>
      
      {/* Main content */}
      <div className="relative z-0">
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
    </div>
  );
} 