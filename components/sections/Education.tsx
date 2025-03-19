"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { GraduationCap, Calendar, Award, MapPin } from "lucide-react";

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
    <section className="py-24 pb-32 bg-gradient-to-b from-[#0f172a] to-black relative overflow-hidden" id="education">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-white/5 bg-[size:40px_40px] [mask-image:radial-gradient(white,transparent_85%)]" />
      
      {/* Animated glow */}
      <div className="absolute bottom-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

      <div className="container px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <SectionHeading title="Education" />
        </motion.div>

        <div className="mt-16 space-y-16">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <Card 
                className="p-8 bg-gradient-to-br from-black/80 to-black/40 border border-gray-800 
                  max-w-3xl mx-auto hover:border-cyan-500/40 transition-all duration-500 shadow-xl 
                  hover:shadow-cyan-900/20 backdrop-blur-sm rounded-xl group relative overflow-hidden"
              >
                {/* Animated gradient border effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-1000" 
                  style={{ 
                    background: 'linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.1), transparent)',
                    backgroundSize: '200% 100%',
                    animation: 'gradient-animate 4s linear infinite'
                  }} 
                />
                
                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-10 h-10 text-cyan-400" />
                    </div>
                    
                    <div className="flex-1 text-center md:text-left">
                      <div className="inline-block bg-cyan-500/10 text-cyan-400 text-xs uppercase tracking-wider font-semibold py-1 px-2 rounded-md mb-2">
                        {edu.duration}
                      </div>
                      
                      <h3 className="text-xl md:text-2xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 group-hover:from-cyan-300 group-hover:to-white transition-all duration-500">
                        {edu.degree}
                      </h3>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 justify-center md:justify-start text-cyan-300">
                          <Award className="w-5 h-5 flex-shrink-0" />
                          <span className="text-lg">{edu.school}</span>
                        </div>
                        
                        <div className="flex flex-wrap justify-center md:justify-start gap-6 text-gray-300">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <span>{edu.location}</span>
                          </div>
                          
                          <div className="flex items-center gap-2 bg-gradient-to-r from-cyan-900/30 to-blue-900/30 px-3 py-1 rounded-full">
                            <span className="text-cyan-300">Score:</span>
                            <span className="text-cyan-100 font-medium">{edu.score}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative element */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-cyan-500/10 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 