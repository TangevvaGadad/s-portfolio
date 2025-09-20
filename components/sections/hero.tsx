"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Download, Mail, Github, Linkedin, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/ui/section"

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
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

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
    },
  }

  return (
    <Section id="home" className="particles-bg animated-bg relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 border border-primary/30 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-16 h-16 border border-secondary/30 rounded-full"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute bottom-40 left-20 w-12 h-12 border border-accent/30 rounded-full"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div className="w-full text-center relative z-10 flex flex-col items-center justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8 w-full flex flex-col items-center"
        >
          {/* Greeting */}
          <motion.div 
            variants={itemVariants} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-2 text-center w-full"
          >
            <motion.p
              className="text-lg md:text-xl text-gray-300"
              variants={floatingVariants}
              animate="animate"
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              Hello, I&apos;m
            </motion.p>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-center w-full"
          >
            <span className="gradient-text glow-text">SWAROOP SALIAN</span>
          </motion.h1>

          {/* Role */}
          <motion.div 
            variants={itemVariants} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-4 text-center w-full"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-200">
              Web Developer | GenAI & DevOps | Full Stack Developer
            </h2>
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <MapPin size={20} />
              <span>Moodbidri, Karnataka, India</span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed text-center w-full"
          >
            Passionate about building innovative web applications with modern technologies. 
            Specializing in React, Next.js, Node.js, and blockchain development. 
            Always eager to learn and create something amazing.
          </motion.p>

          {/* Contact Info */}
          <motion.div
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center gap-6 text-gray-400 w-full"
          >
            <div className="flex items-center space-x-2">
              <Phone size={18} />
              <span>+91-8652306993</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={18} />
              <span>4al22cs176@gmail.com</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="text-lg px-8 py-3">
                <Download className="mr-2" size={20} />
                Download Resume
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="secondary" size="lg" className="text-lg px-8 py-3">
                <Mail className="mr-2" size={20} />
                Contact Me
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center justify-center space-x-6 pt-8"
          >
            <motion.a
              href="https://github.com/swaroopSalian"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-primary transition-colors duration-200"
            >
              <Github size={28} />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/swaroopsalian"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-primary transition-colors duration-200"
            >
              <Linkedin size={28} />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-primary rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </Section>
  )
}
