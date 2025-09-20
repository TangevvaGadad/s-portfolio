"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Section, SectionHeader, SectionTitle, SectionDescription } from "@/components/ui/section"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Calendar, 
  MapPin, 
  ExternalLink, 
  Briefcase,
  GraduationCap,
  Code,
  Cloud,
  Database,
  Shield
} from "lucide-react"

export function Experience() {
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

  const experiences = [
    {
      type: "internship",
      title: "Web Developer Intern",
      company: "Hacfy",
      location: "Remote",
      duration: "2024 - Present",
      description: "Working on modern web applications using React, Next.js, and Node.js. Contributing to full-stack development projects and learning industry best practices.",
      icon: Briefcase,
      color: "from-blue-500 to-cyan-500",
      achievements: [
        "Developed responsive web applications using React and Next.js",
        "Collaborated with team on full-stack development projects",
        "Implemented modern UI/UX designs with Tailwind CSS",
        "Gained experience in agile development methodologies"
      ]
    }
  ]

  const certifications = [
    {
      title: "Data Structures and Algorithms",
      issuer: "CodeChef",
      date: "Feb 2024",
      icon: Code,
      color: "from-orange-500 to-red-500",
      description: "Comprehensive course covering advanced data structures and algorithmic problem-solving techniques."
    },
    {
      title: "Google Cloud Computing Foundations",
      issuer: "NPTEL / Google Cloud",
      date: "Aug 2024",
      icon: Cloud,
      color: "from-blue-500 to-blue-600",
      description: "Fundamental concepts of cloud computing, Google Cloud Platform services, and cloud architecture patterns."
    },
    {
      title: "Data Structures and Algorithms using Python",
      issuer: "Infosys Springboard",
      date: "Dec 2024",
      icon: Database,
      color: "from-green-500 to-blue-500",
      description: "Advanced data structures and algorithms implementation using Python programming language."
    },
    {
      title: "Architecting Cloud Computing Solutions on Microsoft Azure",
      issuer: "Infosys Springboard",
      date: "Mar 2025",
      icon: Shield,
      color: "from-blue-600 to-blue-700",
      description: "Designing and implementing scalable cloud solutions using Microsoft Azure platform and services."
    }
  ]

  return (
    <Section id="experience" className="bg-gradient-to-b from-black to-gray-900">
      <SectionHeader>
        <SectionTitle>Experience & Certifications</SectionTitle>
        <SectionDescription>
          My professional journey, internships, and continuous learning through certifications
        </SectionDescription>
      </SectionHeader>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-16 w-full flex flex-col items-center"
        >
          {/* Experience Section */}
          <div className="w-full">
            <motion.h3 
              variants={itemVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl font-bold gradient-text mb-8 text-center w-full"
            >
              Professional Experience
            </motion.h3>
            
            <div className="relative w-full">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>
              
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="relative flex items-start mb-12"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-primary to-secondary rounded-full border-4 border-black z-10"></div>
                  
                  {/* Content */}
                  <div className="ml-16 flex-1">
                    <Card className="hover-glow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`p-3 rounded-full bg-gradient-to-r ${exp.color}`}>
                              <exp.icon className="w-6 h-6 text-black" />
                            </div>
                            <div>
                              <h4 className="text-xl font-bold text-white">{exp.title}</h4>
                              <p className="text-primary font-semibold">{exp.company}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-gray-400 text-sm">{exp.duration}</p>
                            <p className="text-gray-500 text-sm flex items-center">
                              <MapPin size={14} className="mr-1" />
                              {exp.location}
                            </p>
                          </div>
                        </div>
                        
                        <p className="text-gray-300 mb-4 leading-relaxed">
                          {exp.description}
                        </p>
                        
                        <div className="space-y-2">
                          <h5 className="text-white font-semibold mb-2">Key Achievements:</h5>
                          <ul className="space-y-1">
                            {exp.achievements.map((achievement, achIndex) => (
                              <li key={achIndex} className="text-gray-400 text-sm flex items-start">
                                <span className="text-primary mr-2">•</span>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div>
            <motion.h3 
              variants={itemVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl font-bold gradient-text mb-8 text-center"
            >
              Certifications & Learning
            </motion.h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="hover-glow h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4 mb-4">
                        <div className={`p-3 rounded-full bg-gradient-to-r ${cert.color} flex-shrink-0`}>
                          <cert.icon className="w-6 h-6 text-black" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-bold text-white mb-1">{cert.title}</h4>
                          <p className="text-primary font-semibold text-sm">{cert.issuer}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-400 text-sm flex items-center">
                            <Calendar size={14} className="mr-1" />
                            {cert.date}
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {cert.description}
                      </p>
                      
                      <div className="mt-4 flex items-center text-primary text-sm font-medium">
                        <ExternalLink size={14} className="mr-1" />
                        View Certificate
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Summary */}
          <motion.div 
            variants={itemVariants}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Card className="hover-glow">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="p-3 rounded-full bg-gradient-to-r from-accent to-primary mr-4">
                    <GraduationCap className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold gradient-text">Academic Foundation</h3>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-white mb-2">Current CGPA</h4>
                    <p className="text-3xl font-bold gradient-text">7.6</p>
                    <p className="text-gray-400 text-sm">B.E. Computer Science</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-white mb-2">PU College</h4>
                    <p className="text-3xl font-bold gradient-text">88%</p>
                    <p className="text-gray-400 text-sm">Karnataka Board</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-white mb-2">SSLC</h4>
                    <p className="text-3xl font-bold gradient-text">81.4%</p>
                    <p className="text-gray-400 text-sm">Karnataka Board</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
    </Section>
  )
}
