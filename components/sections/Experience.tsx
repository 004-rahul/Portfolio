"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Calendar, Building2, MapPin, ExternalLink } from "lucide-react";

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
    <section className="py-24 bg-gradient-to-b from-[#0f172a] to-black relative overflow-hidden" id="experience">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-white/5 bg-[size:40px_40px] [mask-image:radial-gradient(white,transparent_85%)]" />
      
      {/* Animated background glow */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="container px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <SectionHeading title="Experience" />
        </motion.div>

        <div className="space-y-12 mt-16 max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative"
            >
              {/* Timeline dot and line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/30 to-blue-600/20 hidden md:block">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20" />
              </div>

              <Card className="p-6 sm:p-8 ml-0 md:ml-10 bg-black/40 border border-gray-800 hover:border-cyan-500/50 transition-all duration-500 shadow-xl hover:shadow-cyan-900/20 backdrop-blur-sm rounded-xl group">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-800/50">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 mb-2 group-hover:from-cyan-300 group-hover:to-white transition-all duration-500">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 sm:gap-4">
                      <Badge variant="outline" className="flex items-center gap-1 text-sm text-cyan-400 border-cyan-400/30 bg-cyan-950/30">
                        <Building2 className="h-3 w-3" />
                        {exp.company}
                      </Badge>
                      <Badge variant="outline" className="flex items-center gap-1 text-sm text-gray-400 border-gray-400/30">
                        <Calendar className="h-3 w-3" />
                        {exp.date}
                      </Badge>
                      {exp.location && (
                        <Badge variant="outline" className="flex items-center gap-1 text-sm text-gray-400 border-gray-400/30">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {exp.link && (
                    <a 
                      href={exp.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-cyan-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1 text-sm font-medium"
                    >
                      Visit <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                
                <ul className="space-y-3">
                  {exp.description.map((point, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                      viewport={{ once: true }}
                      className="text-gray-300 flex items-start gap-3 group/item"
                    >
                      <span className="text-cyan-400 mt-1.5 opacity-80 group-hover/item:opacity-100 transition-opacity">•</span>
                      <span className="group-hover/item:text-white transition-colors duration-300">{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 