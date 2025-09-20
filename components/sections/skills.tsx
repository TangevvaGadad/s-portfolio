"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Section, SectionHeader, SectionTitle, SectionDescription } from "@/components/ui/section"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Code, 
  Cloud, 
  Globe, 
  Shield, 
  Zap,
  Server,
  Users
} from "lucide-react"

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
    },
  }

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: [
        { name: "Java", level: 90, color: "from-orange-500 to-red-500" },
        { name: "JavaScript", level: 95, color: "from-yellow-400 to-orange-500" },
        { name: "TypeScript", level: 85, color: "from-blue-500 to-blue-600" },
        { name: "C/C++", level: 80, color: "from-blue-600 to-blue-800" },
        { name: "Python", level: 75, color: "from-green-500 to-blue-500" },
        { name: "Solidity", level: 70, color: "from-gray-600 to-gray-800" },
      ]
    },
    {
      title: "Frontend Technologies",
      icon: Globe,
      skills: [
        { name: "React.js", level: 95, color: "from-cyan-400 to-blue-500" },
        { name: "Next.js", level: 90, color: "from-gray-800 to-gray-900" },
        { name: "HTML5", level: 95, color: "from-orange-500 to-red-500" },
        { name: "CSS3", level: 90, color: "from-blue-500 to-purple-500" },
        { name: "Tailwind CSS", level: 85, color: "from-cyan-400 to-blue-500" },
        { name: "Web3.js", level: 75, color: "from-yellow-500 to-orange-500" },
      ]
    },
    {
      title: "Backend & Database",
      icon: Server,
      skills: [
        { name: "Node.js", level: 90, color: "from-green-500 to-green-600" },
        { name: "Express.js", level: 85, color: "from-gray-600 to-gray-800" },
        { name: "MongoDB", level: 80, color: "from-green-600 to-green-800" },
        { name: "MySQL", level: 85, color: "from-blue-600 to-blue-800" },
        { name: "PostgreSQL", level: 75, color: "from-blue-700 to-blue-900" },
        { name: "Prisma", level: 70, color: "from-gray-700 to-gray-900" },
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      skills: [
        { name: "Google Cloud", level: 80, color: "from-blue-500 to-blue-600" },
        { name: "Microsoft Azure", level: 75, color: "from-blue-600 to-blue-700" },
        { name: "Docker", level: 70, color: "from-blue-400 to-blue-600" },
        { name: "Git", level: 90, color: "from-orange-500 to-red-500" },
        { name: "GitHub", level: 95, color: "from-gray-700 to-gray-900" },
        { name: "AWS", level: 65, color: "from-orange-500 to-yellow-500" },
      ]
    },
    {
      title: "Blockchain & Web3",
      icon: Shield,
      skills: [
        { name: "Ethereum", level: 80, color: "from-purple-500 to-purple-600" },
        { name: "Smart Contracts", level: 75, color: "from-blue-500 to-purple-500" },
        { name: "MetaMask", level: 85, color: "from-orange-500 to-red-500" },
        { name: "Truffle Suite", level: 70, color: "from-red-500 to-pink-500" },
        { name: "Ganache", level: 75, color: "from-green-500 to-green-600" },
        { name: "IPFS", level: 60, color: "from-blue-400 to-blue-600" },
      ]
    },
    {
      title: "Tools & Frameworks",
      icon: Zap,
      skills: [
        { name: "VS Code", level: 95, color: "from-blue-500 to-blue-600" },
        { name: "Eclipse", level: 80, color: "from-purple-500 to-purple-600" },
        { name: "NPM", level: 90, color: "from-red-500 to-red-600" },
        { name: "Map APIs", level: 75, color: "from-green-500 to-green-600" },
        { name: "Framer Motion", level: 70, color: "from-pink-500 to-purple-500" },
        { name: "Salesforce", level: 65, color: "from-blue-400 to-blue-500" },
      ]
    }
  ]

  const softSkills = [
    "Problem Solving", "Analytical Thinking", "Adaptability", 
    "Presentation", "Team Collaboration", "Strategic Thinking",
    "Communication", "Leadership", "Time Management"
  ]

  return (
    <Section id="skills" className="bg-gradient-to-b from-gray-900 to-black">
      <SectionHeader>
        <SectionTitle>Skills & Technologies</SectionTitle>
        <SectionDescription>
          A comprehensive overview of my technical expertise and soft skills
        </SectionDescription>
      </SectionHeader>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-12 w-full flex flex-col items-center"
      >
          {/* Technical Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {skillCategories.map((category) => (
              <motion.div 
                key={category.title} 
                variants={itemVariants}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <Card className="hover-glow h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-6">
                      <div className="p-3 rounded-full bg-gradient-to-r from-primary to-secondary mr-4">
                        <category.icon className="w-6 h-6 text-black" />
                      </div>
                      <h3 className="text-xl font-bold gradient-text">{category.title}</h3>
                    </div>
                    
                    <div className="space-y-4">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: skillIndex * 0.1 }}
                          className="space-y-2"
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-gray-300 font-medium">{skill.name}</span>
                            <span className="text-primary font-bold">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-gray-800 rounded-full h-2">
                            <motion.div
                              className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: skillIndex * 0.1 }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Soft Skills */}
          <motion.div 
            variants={itemVariants}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Card className="hover-glow">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="p-3 rounded-full bg-gradient-to-r from-accent to-primary mr-4">
                    <Users className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold gradient-text">Soft Skills</h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {softSkills.map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full text-gray-300 hover:border-primary hover:bg-primary/30 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
    </Section>
  )
}
