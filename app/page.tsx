"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Skills } from "@/components/sections/skills"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { Achievements } from "@/components/sections/achievements"
import { Contact } from "@/components/sections/contact"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      
      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-t from-gray-900 to-black border-t border-primary/20 py-16"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold gradient-text mb-4">Swaroop Salian</h3>
            <p className="text-gray-400 mb-6">
              Web Developer | GenAI & DevOps | Full Stack Developer
            </p>
            <p className="text-gray-500 text-sm">
              © 2024 Swaroop Salian. All rights reserved. Built with Next.js, Tailwind CSS, and Framer Motion.
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
