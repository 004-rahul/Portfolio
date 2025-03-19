"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

interface SkillsProps {
  skills: {
    frontend: string[];
    backend: string[];
    databases: string[];
    versionControl: string[];
    tools: string[];
    other: string[];
  };
}

export function Skills({ skills }: SkillsProps) {
  return (
    <section className="py-24 bg-black relative" id="skills">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.15),rgba(255,255,255,0))]" />

      <div className="container px-6 relative">
        <SectionHeading title="Skills" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-4 sm:p-6 bg-black border-gray-800 h-full hover:border-sky-500/50 transition-all duration-300">
                <h3 className="text-lg sm:text-xl font-semibold text-white capitalize mb-4 sm:mb-6">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
                      viewport={{ once: true }}
                      className="px-3 py-1.5 sm:px-4 sm:py-2 bg-sky-500/10 text-sky-400 text-xs sm:text-sm rounded-full font-medium hover:bg-sky-500/20 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 