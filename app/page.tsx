"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ExternalLink, Code, Briefcase, Award, BookOpen, Sparkles, ArrowRight, Github, Linkedin, Database, FileCode, Zap, Globe, TestTube, Settings, Layers, Terminal } from "lucide-react";
import { SiReact, SiNextdotjs, SiNodedotjs, SiMysql, SiPostgresql, SiSqlite, SiHtml5, SiCss3, SiJavascript, SiTypescript, SiGithubactions, SiCloudflare, SiJest, SiVitest, SiJira } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Navigation } from "@/components/navigation";
import { ScrollProgress } from "@/components/scroll-progress";
import { BackToTop } from "@/components/back-to-top";
import { ContactForm } from "@/components/contact-form";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
};

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.8 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 relative overflow-hidden">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />
      
      {/* Navigation */}
      <Navigation />

      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="max-w-5xl mx-auto"
        >
          <motion.div 
            variants={fadeInUp} 
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Avatar className="h-24 w-24 sm:h-28 sm:w-28 ring-4 ring-primary/20 shadow-lg">
                <AvatarFallback className="text-3xl sm:text-4xl bg-gradient-to-br from-primary via-primary/90 to-primary/70 text-primary-foreground font-bold">
                  SD
                </AvatarFallback>
              </Avatar>
            </motion.div>
            <div className="flex-1">
              <motion.h1 
                variants={fadeInUp}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-3 bg-gradient-to-r from-foreground via-foreground/95 to-foreground/80 bg-clip-text text-transparent leading-tight"
              >
                Shubham Desai
              </motion.h1>
              <motion.div 
                variants={fadeInUp}
                className="flex items-center gap-3 mb-6"
              >
                <p className="text-xl sm:text-2xl text-muted-foreground font-medium">FrontEnd Developer</p>
                <Sparkles className="h-5 w-5 text-primary animate-pulse" />
              </motion.div>
            </div>
          </motion.div>

          <motion.p 
            variants={fadeInUp} 
            className="text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed max-w-3xl"
          >
            👋 Software Engineer specializing in web development with a knack for JavaScript, TypeScript, ReactJS & NodeJS. 
            I focus on building quick, user-friendly digital tools and simplifying complex tasks into enjoyable user experiences. 
            <span className="text-foreground font-medium"> Continuously learning and growing!</span>
          </motion.p>

          <motion.div 
            variants={fadeInUp} 
            className="flex flex-wrap gap-4 mb-8"
          >
            <motion.a 
              href="mailto:techgeekshubham@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline" 
                size="lg"
                className="gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm hover:shadow-md"
              >
                <Mail className="h-4 w-4" />
                Email
              </Button>
            </motion.a>
            <motion.a 
              href="tel:+918830926628"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline" 
                size="lg"
                className="gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm hover:shadow-md"
              >
                <Phone className="h-4 w-4" />
                <span className="hidden sm:inline">+91 8830926628</span>
                <span className="sm:hidden">Call</span>
              </Button>
            </motion.a>
            <Button 
              variant="outline" 
              size="lg"
              className="gap-2 shadow-sm"
            >
              <MapPin className="h-4 w-4" />
              <span className="hidden sm:inline">Pune, Maharashtra, India</span>
              <span className="sm:hidden">Pune, India</span>
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={fadeInUp} className="flex items-center gap-4">
            <motion.a
              href="https://github.com/ShubhamRavindraDesai"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              aria-label="GitHub Profile"
              className="group"
            >
              <div className="p-3 rounded-full bg-muted hover:bg-primary/10 border border-border hover:border-primary/30 transition-all duration-300 flex items-center justify-center">
                <Github className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
              </div>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/shubham-ravindra-desai"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              aria-label="LinkedIn Profile"
              className="group"
            >
              <div className="p-3 rounded-full bg-muted hover:bg-primary/10 border border-border hover:border-primary/30 transition-all duration-300 flex items-center justify-center">
                <Linkedin className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
              </div>
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-16">
            <div className="p-3 rounded-xl bg-primary/10">
              <Briefcase className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold">Professional Experience</h2>
              <p className="text-muted-foreground mt-2">Building impactful solutions</p>
            </div>
          </motion.div>

          {/* Job Title Card */}
          <motion.div variants={scaleIn} className="mb-8">
            <Card className="border-2 hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl sm:text-3xl mb-2">
                      Software Engineer
                    </CardTitle>
                    <CardDescription className="text-lg sm:text-xl mb-3">
                      Torinit Technologies Inc.
                    </CardDescription>
                    <Badge variant="secondary" className="text-sm px-3 py-1">
                      2022 - Current
                    </Badge>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </motion.div>

          {/* Projects Grid */}
          <div className="space-y-6">
            {/* Project 1: Maple Leaf Sports & Entertainment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-2 hover:shadow-2xl hover:border-primary/30 transition-all duration-500 group">
                <CardHeader>
                  <CardTitle className="text-xl sm:text-2xl mb-2 group-hover:text-primary transition-colors flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Code className="h-5 w-5 text-primary" />
                    </div>
                    Maple Leaf Sports & Entertainment (Sports)
                  </CardTitle>
                  <CardDescription>Web Application Development</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Developed a web app with multiple dashboards to help the F&B MLSE team track revenue, 
                    labour, and cost of goods sold during sporting and live events across their properties.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Worked on the front end consisting of a web application built on ReactJS with Typescript 
                    and Material UI. The React app interacts with the NodeJS backend to get Data.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["ReactJS", "TypeScript", "Material UI", "NodeJS", "ExpressJS", "PostgreSQL"].map((tech) => (
                      <Badge key={tech} variant="default" className="hover:scale-105 transition-transform">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Project 2: Exo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="border-2 hover:shadow-2xl hover:border-primary/30 transition-all duration-500 group">
                <CardHeader>
                  <CardTitle className="text-xl sm:text-2xl mb-2 group-hover:text-primary transition-colors flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Code className="h-5 w-5 text-primary" />
                    </div>
                    Exo (Automobiles)
                  </CardTitle>
                  <CardDescription>Full Stack Development</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Worked in a diverse remotely distributed fast-paced team as a full stack developer.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Leveraged Cloudflare Workers for edge deployment, enhancing global application performance 
                    and reducing latency. Achieved ultra-fast page load times of{" "}
                    <span className="font-semibold text-foreground">200-500ms</span> by 
                    dynamically fetching JavaScript over <span className="font-semibold text-foreground">WebSockets</span>.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Unit testing using Jest and Cypress.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["Cloudflare Workers", "WebSockets", "Jest", "Cypress"].map((tech) => (
                      <Badge key={tech} variant="default" className="hover:scale-105 transition-transform">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Project 3: Assets Management */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="border-2 hover:shadow-2xl hover:border-primary/30 transition-all duration-500 group">
                <CardHeader>
                  <CardTitle className="text-xl sm:text-2xl mb-2 group-hover:text-primary transition-colors flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Code className="h-5 w-5 text-primary" />
                    </div>
                    Assets Management
                  </CardTitle>
                  <CardDescription>Web Application Development</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    A web application to manage assets. Wrote restful APIs and made sure to write strongly typed interfaces.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["ReactJS", "NodeJS", "TypeScript", "ExpressJS", "MySQL"].map((tech) => (
                      <Badge key={tech} variant="default" className="hover:scale-105 transition-transform">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 rounded-3xl" />
          <div className="relative bg-muted/40 backdrop-blur-sm rounded-3xl p-8 sm:p-12 lg:p-16 border border-border/50">
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-12">
              <div className="p-3 rounded-xl bg-primary/10">
                <Code className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold">Skills</h2>
                <p className="text-muted-foreground mt-2">Technologies I work with</p>
              </div>
            </motion.div>

            <motion.div 
              variants={fadeInUp} 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {[
                {
                  name: "ReactJs / Next.js",
                  icon: SiReact,
                  icon2: SiNextdotjs,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "Node.js",
                  icon: SiNodedotjs,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "MySQL",
                  icon: SiMysql,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "PostgreSQL",
                  icon: SiPostgresql,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "SQLite",
                  icon: SiSqlite,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "HTML5",
                  icon: SiHtml5,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "CSS3",
                  icon: SiCss3,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "JavaScript (ES6+)",
                  icon: SiJavascript,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "TypeScript",
                  icon: SiTypescript,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "REST API",
                  icon: Globe,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "GitHub Actions",
                  icon: SiGithubactions,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "Cloudflare Workers",
                  icon: SiCloudflare,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "Jest",
                  icon: SiJest,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "Vitest",
                  icon: SiVitest,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                },
                {
                  name: "Atlassian/ Jira",
                  icon: SiJira,
                  iconColor: "text-foreground",
                  borderColor: "border-border"
                }
              ].map((skill, index) => {
                const IconComponent = skill.icon;
                const IconComponent2 = skill.icon2;
                const skillWithIcons = skill as typeof skill & { icon3?: typeof skill.icon; icon4?: typeof skill.icon; icon5?: typeof skill.icon };
                const IconComponent3 = skillWithIcons.icon3;
                const IconComponent4 = skillWithIcons.icon4;
                const IconComponent5 = skillWithIcons.icon5;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -5, rotate: 1 }}
                  >
                    <Card className={`hover:shadow-lg ${skill.borderColor} hover:border-primary/40 transition-all duration-300 cursor-pointer h-full border bg-card group`}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className={`flex items-center gap-1.5 flex-shrink-0 ${skill.iconColor}`}>
                            <IconComponent className="h-6 w-6 group-hover:text-primary transition-colors" />
                            {IconComponent2 && <IconComponent2 className="h-6 w-6 group-hover:text-primary transition-colors" />}
                            {IconComponent3 && <IconComponent3 className="h-5 w-5 opacity-70 group-hover:opacity-100 transition-opacity" />}
                            {IconComponent4 && <IconComponent4 className="h-5 w-5 opacity-70 group-hover:opacity-100 transition-opacity" />}
                            {IconComponent5 && <IconComponent5 className="h-5 w-5 opacity-70 group-hover:opacity-100 transition-opacity" />}
                          </div>
                          <p className="text-sm font-medium leading-relaxed text-card-foreground flex-1 pt-0.5">{skill.name}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Qualifications Section */}
      <section id="about" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-12">
            <div className="p-3 rounded-xl bg-primary/10">
              <Award className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold">Qualifications</h2>
              <p className="text-muted-foreground mt-2">Education & Learning</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card className="hover:shadow-xl hover:border-primary/30 transition-all duration-300 h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    B.Com
                  </CardTitle>
                  <CardDescription className="text-base">2018-2021</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Shivaji University, Kolhapur</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card className="hover:shadow-xl hover:border-primary/30 transition-all duration-300 h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    Relevant Courses
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {["ReactJS Fundamentals", "NodeJS for Backend Development", "MongoDB Database Management", "Cloudflare fundamentals"].map((course, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <ArrowRight className="h-4 w-4 text-primary" />
                      <p className="text-sm">{course}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-12">
            <div className="p-3 rounded-xl bg-primary/10">
              <Code className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold">Projects</h2>
              <p className="text-muted-foreground mt-2">Featured work</p>
            </div>
          </motion.div>

          <motion.div variants={scaleIn} className="space-y-6">
            <Card className="hover:shadow-2xl hover:border-primary/30 transition-all duration-500 group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader className="relative">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl sm:text-3xl mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
                      MelodiMix
                      <a 
                        href="https://github.com/ShubhamRavindraDesai/nextjs-music-app" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:scale-110 transition-transform"
                      >
                        <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    </CardTitle>
                    <CardDescription className="text-base sm:text-lg">Music Player Application</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-5 relative">
                <p className="text-muted-foreground leading-relaxed">
                  Developed a music player application utilizing Apple's iTunes API for a comprehensive music library.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Enhanced user experience with snappy, responsive interactions by implementing SWR caching strategies.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Integrated Supabase for seamless email and Google authentication, ensuring secure and convenient user access.
                </p>
                <div className="flex flex-wrap gap-2 pt-4">
                  {["React.js", "Next.js", "TypeScript", "Google OAuth", "Supabase", "SWR", "iTunes API"].map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary" 
                      className="hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="pt-4">
                  <a 
                    href="https://github.com/ShubhamRavindraDesai/nextjs-music-app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" className="gap-2 hover:bg-primary hover:text-primary-foreground transition-all">
                      <Github className="h-4 w-4" />
                      View on GitHub
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* GitHub Repositories Section */}
            <div className="mt-12">
              <motion.div variants={fadeInUp} className="mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold mb-2 flex items-center gap-3">
                  <Github className="h-7 w-7 text-primary" />
                  More Projects on GitHub
                </h3>
                <p className="text-muted-foreground">Check out my other repositories</p>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: "Natournaments", lang: "JavaScript", url: "ShubhamRavindraDesai/Natournaments" },
                  { name: "Todo App React", lang: "TypeScript", url: "ShubhamRavindraDesai/todoAppReact" },
                  { name: "Ecommerce API", lang: "JavaScript", url: "ShubhamRavindraDesai/EcommerceAPI" },
                  { name: "React TypeScript Shopping Cart", lang: "TypeScript", url: "ShubhamRavindraDesai/reactTypescriptshoppingcard" },
                  { name: "Node Farm", lang: "HTML", url: "ShubhamRavindraDesai/nodefarm" },
                ].map((repo, index) => (
                  <motion.div
                    key={repo.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <Card className="hover:shadow-lg hover:border-primary/30 transition-all duration-300 h-full">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-lg mb-1">{repo.name}</h4>
                            <Badge variant="outline" className="text-xs">{repo.lang}</Badge>
                          </div>
                          <a
                            href={`https://github.com/${repo.url}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:scale-110 transition-transform"
                          >
                            <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary" />
                          </a>
                        </div>
                        <a
                          href={`https://github.com/${repo.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          View Repository →
                        </a>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                variants={fadeInUp}
                className="mt-8 text-center"
              >
                <a
                  href="https://github.com/ShubhamRavindraDesai"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all gap-2">
                    <Github className="h-5 w-5" />
                    View All Repositories
                  </Button>
                </a>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-5xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto">
              Always looking out for fun things to build! Let's connect and create something amazing together.
            </p>
          </motion.div>

          <div className="space-y-8">
            {/* Contact Form */}
            <motion.div variants={fadeInUp}>
              <ContactForm />
            </motion.div>

            {/* Contact Info Cards */}
            <motion.div 
              variants={fadeInUp} 
              className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1"
              >
                <Card className="hover:shadow-lg hover:border-primary/30 transition-all duration-300">
                  <CardContent className="p-4 text-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="inline-block mb-3"
                    >
                      <div className="p-2 rounded-full bg-primary/10">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                    </motion.div>
                    <h3 className="font-semibold text-sm mb-2">Email</h3>
                    <a 
                      href="mailto:techgeekshubham@gmail.com" 
                      className="text-xs text-muted-foreground hover:text-primary transition-colors break-all"
                    >
                      techgeekshubham@gmail.com
                    </a>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1"
              >
                <Card className="hover:shadow-lg hover:border-primary/30 transition-all duration-300">
                  <CardContent className="p-4 text-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="inline-block mb-3"
                    >
                      <div className="p-2 rounded-full bg-primary/10">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                    </motion.div>
                    <h3 className="font-semibold text-sm mb-2">Phone</h3>
                    <a 
                      href="tel:+918830926628" 
                      className="text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      +91 8830926628
                    </a>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Back to Top Button */}
      <BackToTop />

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 mt-20 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-muted-foreground"
          >
            © {new Date().getFullYear()} Shubham Desai. Built with Next.js, Tailwind CSS, and shadcn/ui.
          </motion.p>
        </div>
      </footer>
    </div>
  );
}
