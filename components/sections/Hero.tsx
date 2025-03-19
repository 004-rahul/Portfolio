"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowDown, ExternalLink } from "lucide-react";

interface HeroProps {
  name: string;
  summary: string;
  email: string;
}

export function Hero({ name, summary, email }: HeroProps) {
  return (
    <section className="min-h-screen relative flex items-center justify-center bg-gradient-to-b from-black via-black to-[#111111] pt-16" id="top">
      {/* Background gradient circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/4 top-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute -right-1/4 bottom-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute left-1/2 top-3/4 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container px-6 py-12 md:py-24 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <div className="flex flex-col md:flex-row gap-8 items-center mb-10">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-40 h-40 md:w-48 md:h-48 relative mb-6 md:mb-0"
            >
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-sky-500/50 shadow-xl shadow-sky-500/20 relative group">
                <div className="w-full h-full">
                  <Image 
                    src="/profile-photo.jpg" 
                    alt={name} 
                    width={192}
                    height={192}
                    className="object-contain transition-all duration-300 group-hover:scale-105"
                    style={{ objectPosition: "center 10%" }}
                    priority={true}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* LinkedIn badge */}
              <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-black rounded-full border-2 border-sky-500 flex items-center justify-center shadow-lg">
                <a 
                  href="https://www.linkedin.com/in/rahul-patel-889459229" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sky-500 hover:text-sky-400 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="currentColor" 
                    className="w-7 h-7"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-center md:text-left"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-sky-600">
                Hi, I'm {name}
              </h1>
              <div className="w-24 h-1 bg-sky-500 mx-auto md:mx-0 mb-8 rounded-full" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card className="p-8 bg-black/80 border-gray-800 shadow-2xl backdrop-blur-sm mb-12 hover:border-sky-500/30 transition-all duration-300 group rounded-xl">
              <p className="text-gray-300 leading-relaxed text-lg">
                {summary}
              </p>
            </Card>

            <div className="flex justify-center md:justify-start">
              <Button size="lg" variant="outline" className="border-sky-500 hover:bg-sky-500/20 group" asChild>
                <a href="#experience" className="flex items-center">
                  <span>View my work</span>
                  <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform duration-300" />
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}