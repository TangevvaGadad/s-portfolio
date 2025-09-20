"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Section, SectionHeader, SectionTitle, SectionDescription } from "@/components/ui/section"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Cloud, Cpu, Users, Award } from "lucide-react"

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  }

  const stats = [
    { icon: Code, label: "Projects Completed", value: "10+" },
    { icon: Database, label: "Technologies", value: "15+" },
    { icon: Cloud, label: "Cloud Certifications", value: "3" },
    { icon: Cpu, label: "Years Learning", value: "3+" },
    { icon: Users, label: "Team Projects", value: "5+" },
    { icon: Award, label: "Achievements", value: "8+" },
  ]

  return (
    <Section
      id="about"
      className="bg-gradient-to-b from-black to-gray-900"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full flex flex-col items-center"
      >
        {/* Header */}
        <SectionHeader className="text-center mb-12">
          <SectionTitle>About Me</SectionTitle>
          <SectionDescription>
            Get to know more about my journey, skills, and passion for technology
          </SectionDescription>
        </SectionHeader>

        {/* About Content */}
        <motion.div 
          variants={itemVariants} 
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-8 w-full mb-16 flex justify-center"
        >
          <Card className="hover-glow w-full max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold gradient-text mb-4 text-center">My Story</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed text-center max-w-3xl mx-auto">
                <p>
                    I&apos;m a passionate Computer Science Engineering student at Alva&apos;s Institute of Engineering and Technology, 
                    currently pursuing my Bachelor&apos;s degree with a CGPA of 7.6. My journey in technology began with a 
                    curiosity for solving complex problems and building innovative solutions.
                </p>
                <p>
                  With expertise in modern web technologies including React, Next.js, Node.js, and blockchain development, 
                  I specialize in creating full-stack applications that are both functional and user-friendly. My experience 
                  spans from traditional web development to cutting-edge blockchain technologies and cloud computing.
                </p>
                <p>
                    I&apos;m particularly interested in the intersection of artificial intelligence, web development, and DevOps, 
                    constantly exploring new ways to integrate these technologies to create more efficient and intelligent systems.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          variants={itemVariants} 
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full flex justify-center"
        >
          <div className="w-full max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold gradient-text mb-8 text-center">Key Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex justify-center"
                >
                  <Card className="hover-glow h-full w-full max-w-xs">
                    <CardContent className="p-6 text-center flex flex-col items-center justify-center h-full">
                      <motion.div
                        className="mx-auto mb-4 p-3 rounded-full bg-gradient-to-r from-primary to-secondary w-fit"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <stat.icon className="w-8 h-8 text-black" />
                      </motion.div>
                      <h3 className="text-3xl font-bold gradient-text mb-2">
                        {stat.value}
                      </h3>
                      <p className="text-gray-400 text-sm font-medium">
                        {stat.label}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  )
}
