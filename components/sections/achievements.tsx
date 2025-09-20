"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Section, SectionHeader, SectionTitle, SectionDescription } from "@/components/ui/section"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Award, 
  Trophy, 
  Users, 
  Code, 
  Music,
  Globe,
  FileText,
  Star
} from "lucide-react"

export function Achievements() {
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

  const achievements = [
    {
      title: "IEEE Research Publication",
      description: "Co-authored and published 'Fortifying IoT Networks: A Blockchain-Based Communication Security Paradigm' at IEEE CICN 2024, contributing to advancements in blockchain-based IoT security.",
      icon: FileText,
      color: "from-blue-500 to-purple-500",
      category: "Research",
      year: "2024",
      impact: "High",
      details: [
        "Published in IEEE International Conference on Computational Intelligence and Communication Networks",
        "Contributed to blockchain-based IoT security research",
        "Collaborated with academic research team",
        "Presented findings at international conference"
      ]
    },
    {
      title: "Interclub Tennis Tournament Winner",
      description: "Secured 1st Place in Interclub Tennis Tournament (Dec 2018), demonstrating teamwork, strategy, and consistent athletic performance.",
      icon: Trophy,
      color: "from-yellow-500 to-orange-500",
      category: "Sports",
      year: "2018",
      impact: "Medium",
      details: [
        "Competed against multiple clubs",
        "Demonstrated strategic thinking and teamwork",
        "Maintained consistent performance throughout tournament",
        "Showcased leadership and sportsmanship"
      ]
    },
    {
      title: "Hindustani Classical Music",
      description: "Completed 4 levels of Hindustani Classical Music examinations between 2014-2019, showcasing dedication, discipline, and creative expression.",
      icon: Music,
      color: "from-pink-500 to-red-500",
      category: "Arts",
      year: "2014-2019",
      impact: "Medium",
      details: [
        "Completed 4 progressive levels of classical music training",
        "Developed musical skills and cultural appreciation",
        "Demonstrated long-term commitment and discipline",
        "Enhanced creative and artistic expression"
      ]
    }
  ]

  const activities = [
    {
      title: "Digital Literacy Teaching",
      description: "Volunteered to teach digital literacy skills to students in rural villages, helping bridge the digital divide and empowering communities with technology knowledge.",
      icon: Users,
      color: "from-green-500 to-teal-500",
      category: "Community Service",
      impact: "High",
      details: [
        "Taught basic computer skills to rural students",
        "Organized workshops on internet safety and digital tools",
        "Mentored students in technology adoption",
        "Contributed to community development initiatives"
      ]
    },
    {
      title: "Coding Challenge Participation",
      description: "Active participant in various coding challenges and hackathons, consistently ranking in top positions and solving complex algorithmic problems.",
      icon: Code,
      color: "from-cyan-500 to-blue-500",
      category: "Technical",
      impact: "High",
      details: [
        "Participated in multiple coding competitions",
        "Achieved high rankings in algorithmic challenges",
        "Solved complex data structure and algorithm problems",
        "Contributed to open-source projects"
      ]
    },
    {
      title: "Event Organization & Management",
      description: "Led and organized various technical and cultural events at college, demonstrating leadership skills and event management capabilities.",
      icon: Globe,
      color: "from-purple-500 to-pink-500",
      category: "Leadership",
      impact: "Medium",
      details: [
        "Organized technical workshops and seminars",
        "Coordinated cultural and academic events",
        "Managed teams and resources effectively",
        "Enhanced communication and leadership skills"
      ]
    }
  ]

  const stats = [
    { label: "Research Papers", value: "1", icon: FileText, color: "from-blue-500 to-purple-500" },
    { label: "Tennis Championships", value: "1", icon: Trophy, color: "from-yellow-500 to-orange-500" },
    { label: "Music Levels", value: "4", icon: Music, color: "from-pink-500 to-red-500" },
    { label: "Community Projects", value: "5+", icon: Users, color: "from-green-500 to-teal-500" },
    { label: "Coding Challenges", value: "20+", icon: Code, color: "from-cyan-500 to-blue-500" },
    { label: "Events Organized", value: "10+", icon: Globe, color: "from-purple-500 to-pink-500" }
  ]

  return (
    <Section id="achievements" className="bg-gradient-to-b from-black to-gray-900">
      <SectionHeader>
        <SectionTitle>Achievements & Activities</SectionTitle>
        <SectionDescription>
          Recognition, accomplishments, and contributions that showcase my dedication to excellence and community impact
        </SectionDescription>
      </SectionHeader>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-16 w-full flex flex-col items-center"
        >
          {/* Stats Overview */}
          <motion.div 
            variants={itemVariants}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Card className="hover-glow">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold gradient-text mb-8 text-center">Achievement Overview</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="text-center"
                    >
                      <div className={`mx-auto mb-3 p-4 rounded-full bg-gradient-to-r ${stat.color} w-fit`}>
                        <stat.icon className="w-6 h-6 text-black" />
                      </div>
                      <h4 className="text-2xl font-bold gradient-text mb-1">{stat.value}</h4>
                      <p className="text-gray-400 text-sm">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Major Achievements */}
          <div>
            <motion.h3 
              variants={itemVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl font-bold gradient-text mb-8 text-center"
            >
              Major Achievements
            </motion.h3>
            
            <div className="space-y-8">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <Card className="hover-glow">
                    <CardContent className="p-8">
                      <div className="flex items-start space-x-6">
                        <div className={`p-4 rounded-full bg-gradient-to-r ${achievement.color} flex-shrink-0`}>
                          <achievement.icon className="w-8 h-8 text-black" />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4 className="text-2xl font-bold text-white mb-2">{achievement.title}</h4>
                              <div className="flex items-center space-x-4 mb-3">
                                <span className="px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-sm font-medium">
                                  {achievement.category}
                                </span>
                                <span className="text-gray-400">{achievement.year}</span>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                  achievement.impact === 'High' 
                                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                    : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                                }`}>
                                  {achievement.impact} Impact
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-gray-300 leading-relaxed mb-6">
                            {achievement.description}
                          </p>
                          
                          <div>
                            <h5 className="text-white font-semibold mb-3">Key Highlights:</h5>
                            <ul className="space-y-2">
                              {achievement.details.map((detail, detailIndex) => (
                                <li key={detailIndex} className="text-gray-400 text-sm flex items-start">
                                  <Star className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Activities & Contributions */}
          <div>
            <motion.h3 
              variants={itemVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-3xl font-bold gradient-text mb-8 text-center"
            >
              Activities & Contributions
            </motion.h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((activity, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Card className="hover-glow h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className={`p-3 rounded-full bg-gradient-to-r ${activity.color} mr-4`}>
                          <activity.icon className="w-6 h-6 text-black" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-white">{activity.title}</h4>
                          <span className="px-2 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-xs font-medium">
                            {activity.category}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 text-sm leading-relaxed mb-4">
                        {activity.description}
                      </p>
                      
                      <div>
                        <h5 className="text-white font-semibold mb-2 text-sm">Contributions:</h5>
                        <ul className="space-y-1">
                          {activity.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="text-gray-400 text-xs flex items-start">
                              <span className="text-primary mr-2">•</span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recognition Summary */}
          <motion.div 
            variants={itemVariants}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Card className="hover-glow">
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center mb-6">
                  <div className="p-4 rounded-full bg-gradient-to-r from-accent to-primary mr-4">
                    <Award className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold gradient-text">Recognition Summary</h3>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                  <div className="text-center">
                    <h4 className="text-3xl font-bold gradient-text mb-2">1</h4>
                    <p className="text-gray-400">IEEE Research Publication</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-3xl font-bold gradient-text mb-2">5+</h4>
                    <p className="text-gray-400">Community Service Projects</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-3xl font-bold gradient-text mb-2">20+</h4>
                    <p className="text-gray-400">Coding Challenges Completed</p>
                  </div>
                </div>
                
                <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
                  These achievements reflect my commitment to continuous learning, community service, 
                  and excellence in both technical and personal development. I believe in using my 
                  skills to make a positive impact while constantly pushing the boundaries of what I can achieve.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
    </Section>
  )
}
