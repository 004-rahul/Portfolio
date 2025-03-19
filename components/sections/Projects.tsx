"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
}

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-black to-[#0f172a] relative overflow-hidden" id="projects">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-white/5 bg-[size:40px_40px] [mask-image:radial-gradient(white,transparent_85%)]" />
      
      {/* Animated glow */}
      <div className="absolute top-40 -left-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />

      <div className="container px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <SectionHeading title="Projects" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 mt-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <Card className="h-full bg-gradient-to-br from-black/80 to-black/40 backdrop-blur-sm border border-gray-800 hover:border-cyan-500/40 transition-all duration-500 group rounded-xl relative overflow-hidden">
                {/* Project image background */}
                {project.image && (
                  <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                  </div>
                )}
                
                {/* Hover glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 blur transition-opacity duration-700" />
                
                <div className="p-6 sm:p-8 relative z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    {/* <div className="bg-cyan-500/10 text-cyan-400 text-xs uppercase tracking-wider font-semibold py-1 px-2 rounded-md inline-block mb-3">
                      Project
                    </div> */}
                    
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-gray-300">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-3 pt-2">
                      {project.github && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/20 transition-all duration-300"
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
                            <Github className="h-4 w-4" />
                            <span>GitHub</span>
                          </a>
                        </Button>
                      )}
                      
                      {project.demo && (
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0 shadow-md shadow-cyan-500/20"
                          asChild
                        >
                          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </motion.div>
                </div>
                
                {/* Corner decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 transform rotate-45 translate-x-12 -translate-y-4 bg-gradient-to-r from-cyan-500/30 to-blue-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 