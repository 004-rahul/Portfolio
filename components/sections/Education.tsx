"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { GraduationCap, Calendar, Award } from "lucide-react";

interface Education {
  degree: string;
  school: string;
  location: string;
  duration: string;
  score: string;
}

interface EducationProps {
  education: Education[];
}

export function Education({ education }: EducationProps) {
  return (
    <section className="py-24 pb-32 bg-black relative" id="education">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-transparent" />

      <div className="container px-6 relative">
        <SectionHeading title="Education" />

        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <Card className="p-6 sm:p-8 bg-black border-gray-800 max-w-2xl mx-auto hover:border-sky-500/50 transition-all duration-300">
              <div className="flex items-center justify-center mb-4 sm:mb-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-sky-500/10 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-sky-400" />
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white text-center mb-4 sm:mb-6">
                {edu.degree}
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3 justify-center text-sky-400">
                  <Award className="w-5 h-5" />
                  <span className="text-lg">{edu.school}</span>
                </div>

                <div className="flex flex-wrap justify-center gap-6 text-gray-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>{edu.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Score:</span>
                    <span>{edu.score}</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
} 