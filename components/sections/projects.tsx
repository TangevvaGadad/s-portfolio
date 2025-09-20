"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Section, SectionHeader, SectionTitle, SectionDescription } from "@/components/ui/section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ExternalLink, 
  Github, 
  Calendar,
  Code,
  Database,
  Globe,
  Shield,
  Map,
  Users,
  Zap
} from "lucide-react"

export function Projects() {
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
    hidden: { y: 30, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
    },
  }

  const projects = [
    {
      title: "Twitter DApp on Blockchain",
      description: "A decentralized Twitter-like application for secure tweet storage and user interaction on the Ethereum blockchain. Built with Solidity smart contracts and React frontend.",
      image: "/api/placeholder/600/400",
      technologies: ["Solidity", "JavaScript", "ReactJS", "Web3.js", "MetaMask", "Ethereum"],
      features: [
        "Decentralized tweet storage on blockchain",
        "User authentication via MetaMask",
        "Smart contract integration",
        "Real-time transaction management",
        "Ethereum testnet deployment"
      ],
      duration: "Mar 2025 – Apr 2025",
      status: "In Progress",
      github: "https://github.com/swaroopSalian/twitter-dapp",
      demo: "https://twitter-dapp-demo.vercel.app",
      icon: Shield,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Disaster Management System",
      description: "A real-time emergency response web application for disaster management with relief tracking, geolocation-based requests, and live heatmap visualizations.",
      image: "/api/placeholder/600/400",
      technologies: ["ReactJS", "Node.js", "JavaScript", "MongoDB", "Map APIs", "Real-time"],
      features: [
        "Real-time emergency response system",
        "Geolocation-based request tracking",
        "Live heatmap visualizations",
        "Scalable backend architecture",
        "Concurrent disaster event support"
      ],
      duration: "Jan 2025 – Feb 2025",
      status: "In Progress",
      github: "https://github.com/swaroopSalian/disaster-management",
      demo: "https://disaster-management.vercel.app",
      icon: Map,
      color: "from-red-500 to-orange-500"
    },
    {
      title: "AI Career Coach",
      description: "An intelligent career guidance platform that uses AI to provide personalized career recommendations, skill assessments, and learning paths for students and professionals.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "Python", "AI/ML", "OpenAI API", "MongoDB"],
      features: [
        "AI-powered career recommendations",
        "Personalized skill assessments",
        "Learning path generation",
        "Industry trend analysis",
        "Progress tracking dashboard"
      ],
      duration: "Nov 2024 – Dec 2024",
      status: "Completed",
      github: "https://github.com/swaroopSalian/ai-career-coach",
      demo: "https://ai-career-coach.vercel.app",
      icon: Users,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "VidSync Decentralized Video Editor",
      description: "A blockchain-based video editing platform that allows users to create, edit, and share videos in a decentralized manner with NFT-based ownership and monetization.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Web3.js", "IPFS", "Solidity", "FFmpeg", "Ethereum"],
      features: [
        "Decentralized video storage on IPFS",
        "NFT-based video ownership",
        "Collaborative editing features",
        "Monetization through smart contracts",
        "Cross-platform compatibility"
      ],
      duration: "Sep 2024 – Oct 2024",
      status: "Completed",
      github: "https://github.com/swaroopSalian/vidsync-editor",
      demo: "https://vidsync-editor.vercel.app",
      icon: Globe,
      color: "from-green-500 to-blue-500"
    },
    {
      title: "Marks Management System",
      description: "A comprehensive academic management system for educational institutions to track student performance, generate reports, and manage academic records efficiently.",
      image: "/api/placeholder/600/400",
      technologies: ["React", "Node.js", "MySQL", "Express.js", "Chart.js", "PDF Generation"],
      features: [
        "Student performance tracking",
        "Automated report generation",
        "Grade calculation algorithms",
        "Data visualization with charts",
        "Multi-user role management"
      ],
      duration: "Jul 2024 – Aug 2024",
      status: "Completed",
      github: "https://github.com/swaroopSalian/marks-management",
      demo: "https://marks-management.vercel.app",
      icon: Database,
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: "Book Sharing App",
      description: "A community-driven book sharing platform that connects book lovers, enables book exchanges, and promotes reading culture through a user-friendly mobile and web interface.",
      image: "/api/placeholder/600/400",
      technologies: ["React Native", "React", "Node.js", "MongoDB", "Firebase", "Stripe"],
      features: [
        "Book listing and search functionality",
        "User rating and review system",
        "Secure payment integration",
        "Real-time messaging",
        "Location-based book discovery"
      ],
      duration: "May 2024 – Jun 2024",
      status: "Completed",
      github: "https://github.com/swaroopSalian/book-sharing-app",
      demo: "https://book-sharing-app.vercel.app",
      icon: Code,
      color: "from-indigo-500 to-purple-500"
    }
  ]

  return (
    <Section id="projects" className="bg-gradient-to-b from-gray-900 to-black">
      <SectionHeader>
        <SectionTitle>Featured Projects</SectionTitle>
        <SectionDescription>
          A showcase of my most impactful projects, demonstrating my skills in full-stack development, blockchain, and modern web technologies
        </SectionDescription>
      </SectionHeader>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-12 w-full flex flex-col items-center"
      >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center w-full`}
            >
              {/* Project Image */}
              <div className="flex-1 w-full">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative overflow-hidden rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 border border-primary/20 w-full"
                >
                  <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center w-full">
                    <div className={`p-8 rounded-full bg-gradient-to-r ${project.color}`}>
                      <project.icon className="w-16 h-16 text-black" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </motion.div>
              </div>

              {/* Project Content */}
              <div className="flex-1 w-full">
                <Card className="hover-glow w-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full bg-gradient-to-r ${project.color}`}>
                          <project.icon className="w-5 h-5 text-black" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl">{project.title}</CardTitle>
                          <div className="flex items-center space-x-4 mt-2">
                            <span className="text-sm text-gray-400 flex items-center">
                              <Calendar size={14} className="mr-1" />
                              {project.duration}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              project.status === 'Completed' 
                                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                            }`}>
                              {project.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="text-gray-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                      <ul className="space-y-1">
                        {project.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="text-gray-400 text-sm flex items-start">
                            <span className="text-primary mr-2">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-white font-semibold mb-3">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4 pt-4">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2" size={16} />
                            View Code
                          </a>
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button variant="secondary" asChild>
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2" size={16} />
                            Live Demo
                          </a>
                        </Button>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.6, ease: "easeOut" }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-16 w-full"
        >
          <Card className="hover-glow w-full">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold gradient-text mb-4 text-center w-full">
                Interested in my work?
              </h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto text-center w-full">
                I&apos;m always excited to work on new projects and collaborate with amazing people. 
                Let&apos;s discuss how we can bring your ideas to life!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" asChild>
                    <a href="#contact">
                      <Zap className="mr-2" size={20} />
                      Start a Project
                    </a>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="secondary" size="lg" asChild>
                    <a href="https://github.com/swaroopSalian" target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2" size={20} />
                      View All Projects
                    </a>
                  </Button>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
    </Section>
  )
}
