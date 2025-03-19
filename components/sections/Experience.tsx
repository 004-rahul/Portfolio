"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Calendar, Building2 } from "lucide-react";

interface Experience {
  title: string;
  company: string;
  location: string;
  date: string;
  description: string[];
  skills: string[];
  link?: string;
}

interface ExperienceProps {
  experiences: Experience[];
}

export function Experience({ experiences }: ExperienceProps) {
  return (
    <section className="py-24 bg-black relative" id="experience">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-grid-white/5 bg-[size:40px_40px] [mask-image:radial-gradient(white,transparent_85%)]" />

      <div className="container px-6 relative">
        <SectionHeading title="Experience" />

        <div className="space-y-12 mt-16 max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline dot and line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-sky-500/20 hidden md:block">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-sky-500" />
              </div>

              <Card className="p-6 sm:p-8 ml-0 md:ml-8 bg-black border-gray-800 hover:border-sky-500/50 transition-all duration-300 shadow-xl hover:shadow-sky-500/5">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {exp.title}
                </h3>
                <div className="flex flex-wrap gap-2 sm:gap-4 mb-4 sm:mb-6">
                  <Badge variant="outline" className="flex items-center gap-1 text-sm text-sky-400 border-sky-400/30">
                    <Building2 className="h-3 w-3" />
                    {exp.company}
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1 text-sm text-gray-400 border-gray-400/30">
                    <Calendar className="h-3 w-3" />
                    {exp.date}
                  </Badge>
                </div>
                <ul className="space-y-3">
                  {exp.description.map((point, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
                      viewport={{ once: true }}
                      className="text-gray-300 flex items-start gap-3"
                    >
                      <span className="text-sky-400 mt-1.5">•</span>
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
                
                {/* <div className="flex flex-wrap gap-2 mt-6">
                  {exp.skills.map((skill, i) => (
                    <Badge key={i} variant="secondary" className="bg-sky-500/10 text-sky-400 hover:bg-sky-500/20 border-none">
                      {skill}
                    </Badge>
                  ))}
                </div> */}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 