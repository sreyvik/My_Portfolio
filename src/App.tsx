/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import sreyvikImage from './sreyvik.png';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Download, 
  Code2, 
  Cpu, 
  Palette, 
  MessageSquare,
  ChevronRight,
  BookOpen,
  Send,
  User,
  GraduationCap,
  Briefcase,
  Terminal,
  Languages,
  CheckCircle2,
  Trophy
} from 'lucide-react';

// --- Types ---
interface Project {
  title: string;
  period: string;
  role: string;
  tech: string[];
  description: string[];
}

interface Skill {
  name: string;
  level: number; // 0 to 100
  color: string;
}

// --- Data ---
const INFO = {
  name: "Sreyvik Von",
  role: "Web Developer",
  age: 19,
  location: "Battambang Province, Cambodia",
  currentStudy: "Passerelles Numériques Cambodia (PNC)",
  major: "Web Development",
  aboutMe: "I am a student at Passerelles Numériques Cambodia (PNC), and my major is Web Development. I'm passionate about building responsive, user-friendly web applications and exploring new technologies.",
  contact: {
    phone: "0719052402",
    email: "sreyvik.von@student.passerellesnumeriques.org",
    address: "Street 371, Phum Tropeang Chhuk(Borey Sorla) Sangkat Tek Thla, Khan Sen Sok, Phnom Penh"
  },
  education: [
    {
      degree: "Association Degree",
      institution: "Passerellesnumeriques Cambodia",
      period: "2025 - 2026",
      details: "Focused on modern web technologies and software engineering principles."
    },
    {
      degree: "Diploma of High School",
      institution: "Anlong Vil",
      period: "2024",
      details: "Completed secondary education with strong academic standing."
    }
  ],
  projects: [
    {
      title: "Virtual Company I (VC1) Project",
      period: "Feb 16 2026 – Mar 31 2026",
      role: "Developer",
      tech: ["React", "HTML", "CSS", "JavaScript", "Bootstrap5", "MySQL", "Laravel"],
      description: [
        "Created the 'Chomnouy-SYSTEM' system",
        "Designed and developed responsive user interfaces using React and Bootstrap5",
        "Integrated frontend with backend APIs and MySQL database",
        "Collaborated with team members using GitHub for version control"
      ]
    },
    {
      title: "JavaScript Project",
      period: "Dec 2025 – Jan 2026",
      role: "Project Manager",
      tech: ["HTML", "CSS", "JavaScript", "GitHub"],
      description: [
        "Created the 'Noted' website",
        "Designed and organized the website structure and user flow",
        "Monitored project progress and solved team collaboration issues",
        "Strengthened leadership and problem-solving skills"
      ]
    },
    {
      title: "Algorithm Project",
      period: "Sep 2025 – Oct 2025",
      role: "Individual Developer",
      tech: ["HTML", "CSS", "Python", "Flask", "GitHub"],
      description: [
        "Created the 'Automatically Documentation' website",
        "Built frontend interfaces using HTML and CSS for a clean experience",
        "Developed backend functionality using Python and Flask to process data"
      ]
    },
    {
      title: "Web Design Project",
      period: "Oct 22 2025 – Nov 6 2025",
      role: "Individual Developer",
      tech: ["HTML", "CSS", "SASS", "JavaScript", "GitHub"],
      description: [
        "Created the 'Digital Technology' website type of company",
        "Design wireframe and built frontend interfaces"
      ]
    },
    {
      title: "GitHub Project",
      period: "Aug 2025 – Sep 2025",
      role: "Developer",
      tech: ["HTML", "CSS", "GitHub"],
      description: [
        "Created the 'Music' website",
        "Developed a responsive music web application for browsing and playing audio content"
      ]
    },
    {
      title: "Design Project",
      period: "May 2025 – Jun 2026",
      role: "Designer",
      tech: ["Figma"],
      description: [
        "Created the 'Gym online training' app",
        "Designed wireframe and mockup",
        "Designed prototype"
      ]
    }
  ],
  technicalSkills: [
    { name: "HTML / CSS", level: 95, color: "bg-green-500" },
    { name: "JavaScript", level: 85, color: "bg-yellow-500" },
    { name: "React", level: 80, color: "bg-green-600" },
    { name: "PHP / Laravel", level: 75, color: "bg-red-500" },
    { name: "Python / Flask", level: 70, color: "bg-yellow-600" },
    { name: "MySQL", level: 80, color: "bg-green-700" }
  ],
  tools: ["Git", "GitHub", "Jira", "Figma", "Postman", "Netlify/Vercel", "AWS (EC2)", "Docker", "AI Tools"],
  softSkills: ["Communication", "Teamwork", "Time management", "Problem Solving", "Adaptability", "Responsibility", "Critical Thinking"],
  languages: ["Khmer (Native)", "English (Level B1)"],
  interests: ["Coding", "Reading tech books", "Learning new languages", "Personal projects"],
  references: [
    { name: "Rady Y", title: "PNC WEP Coordinator", phone: "012 251 803", email: "rady.y@passerellesnumeriques.org" },
    { name: "Mengheang Pho", title: "PNC IT Trainer", phone: "016 433 896", email: "mengheang.pho@passerellesnumeriques.org" }
  ]
};

// --- Components ---

const Nav = () => (
  <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="font-bold text-xl tracking-tighter flex items-center gap-2">
        <span className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white">S</span>
        <span>Sreyvik <span className="text-red-600">Von</span></span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
        {['About', 'Experience', 'Skills', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-green-600 transition-colors uppercase tracking-wider text-xs">
            {item}
          </a>
        ))}
      </div>
      <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-sm">
        Hire Me
      </button>
    </div>
  </nav>
);

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl font-display font-black tracking-tight text-gray-900 mb-2 uppercase"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-gray-500 font-medium"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 60 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="h-1.5 bg-red-600 mt-4 rounded-full"
    />
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-gray-900 font-sans selection:bg-yellow-200">
      <Nav />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-green-50 opacity-50 z-0 skew-x-[-15deg] translate-x-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl z-0" />
        
        <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block py-1 px-3 bg-red-100 text-red-700 rounded-lg text-xs font-bold uppercase tracking-widest mb-6">
              Available for work
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-black leading-tight mb-6">
              WEB <br />
              <span className="text-green-600">DEVELOPER</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              Hello, I'm <span className="text-red-600 font-bold">Sreyvik Von</span>. 
              An enthusiastic developer focused on crafting clean, high-performance web solutions at 
              <span className="bg-yellow-100 px-1 ml-1">Passerelles Numériques Cambodia</span>.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg active:scale-95 group">
                Download CV <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>
              <div className="flex items-center gap-2 text-sm font-bold ml-4">
                <a href="https://github.com/sreyvik" className="w-12 h-12 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/sreyvik-von-794b33394/" className="w-12 h-12 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative group">
              <div className="absolute -top-4 -left-4 w-full h-full border-4 border-yellow-400 rounded-3xl z-0 transform transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />
              <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-green-600 rounded-3xl z-0 transform transition-transform group-hover:-translate-x-2 group-hover:-translate-y-2" />
              <div className="relative z-10 w-80 h-96 overflow-hidden rounded-2xl bg-gray-200">
                <img 
                  src={sreyvikImage}
                  alt="Sreyvik Von"
                  className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl z-20 border border-gray-100">
                <div className="text-4xl font-bold text-red-600">2026</div>
                <div className="text-xs uppercase font-black text-gray-400 tracking-widest mt-1">Graduate Batch</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white border-y border-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle title="About Me" subtitle="My Journey and Passion" />
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {INFO.aboutMe}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex border-l-4 border-green-600 pl-4 py-1">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Major</h4>
                    <p className="font-bold text-gray-900">{INFO.major}</p>
                  </div>
                </div>
                <div className="flex border-l-4 border-red-600 pl-4 py-1">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Age</h4>
                    <p className="font-bold text-gray-900">{INFO.age} Years Old</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-8 rounded-3xl bg-green-50 flex flex-col justify-between">
                <Code2 className="w-8 h-8 text-green-600" />
                <h3 className="text-xl font-bold mt-4">Web Development</h3>
              </div>
              <div className="p-8 rounded-3xl bg-yellow-50 flex flex-col justify-between translate-y-8">
                <Cpu className="w-8 h-8 text-yellow-600" />
                <h3 className="text-xl font-bold mt-4">Algorithms</h3>
              </div>
              <div className="p-8 rounded-3xl bg-red-50 flex flex-col justify-between">
                <Palette className="w-8 h-8 text-red-600" />
                <h3 className="text-xl font-bold mt-4">UI Design</h3>
              </div>
              <div className="p-8 rounded-3xl bg-gray-50 flex flex-col justify-between translate-y-8">
                <Terminal className="w-8 h-8 text-gray-600" />
                <h3 className="text-xl font-bold mt-4">Backend Ops</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Education Section */}
      <section id="experience" className="py-20 px-6 bg-gray-50/50">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Journey" subtitle="Experience & Education" />
          
          <div className="bg-white rounded-[2rem] p-4 md:p-12 shadow-sm border border-gray-100">
            <div className="flex gap-4 mb-12 border-b border-gray-100 pb-6 overflow-x-auto no-scrollbar">
              <button 
                onClick={() => setActiveTab('experience')}
                className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all ${activeTab === 'experience' ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
              >
                Work Experience
              </button>
              <button 
                onClick={() => setActiveTab('education')}
                className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all ${activeTab === 'education' ? 'bg-red-600 text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
              >
                Education
              </button>
            </div>

            <div className="space-y-12">
              <AnimatePresence mode="wait">
                {activeTab === 'experience' ? (
                  <motion.div
                    key="exp"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="grid gap-12"
                  >
                    {INFO.projects.map((project, idx) => (
                      <div key={idx} className="relative pl-8 md:pl-12 border-l-2 border-gray-100 hover:border-green-600 transition-colors">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-green-600" />
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                          <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
                          <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold uppercase">{project.period}</span>
                        </div>
                        <p className="text-red-600 font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                          <Briefcase className="w-4 h-4" /> {project.role}
                        </p>
                        <div className="grid md:grid-cols-3 gap-8">
                          <div className="md:col-span-2">
                            <ul className="space-y-3">
                              {project.description.map((desc, i) => (
                                <li key={i} className="flex gap-3 text-gray-600 text-sm leading-relaxed">
                                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                                  {desc}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex flex-wrap gap-2 content-start">
                            {project.tech.map(t => (
                              <span key={t} className="bg-yellow-50 text-yellow-700 border border-yellow-100 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="edu"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="grid gap-12"
                  >
                    {INFO.education.map((edu, idx) => (
                      <div key={idx} className="relative pl-8 md:pl-12 border-l-2 border-gray-100 hover:border-red-600 transition-colors">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-red-600" />
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                          <h3 className="text-2xl font-bold text-gray-900">{edu.institution}</h3>
                          <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold uppercase">{edu.period}</span>
                        </div>
                        <p className="text-green-600 font-bold text-sm uppercase tracking-widest mb-2 flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" /> {edu.degree}
                        </p>
                        <p className="text-gray-600">{edu.details}</p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 overflow-hidden bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle title="Skills" subtitle="Technical Proficiency" />
          
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              {INFO.technicalSkills.map((skill, idx) => (
                <div key={idx} className="group">
                  <div className="flex justify-between items-end mb-2">
                    <span className="font-bold text-sm uppercase tracking-widest">{skill.name}</span>
                    <span className="text-xs font-bold text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: idx * 0.1 }}
                      className={`h-full ${skill.color} group-hover:opacity-80 transition-opacity`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-yellow-400 p-8 rounded-[2rem] text-gray-900">
                <Terminal className="w-10 h-10 mb-6" />
                <h3 className="text-xl font-bold mb-4">Development Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {INFO.tools.map(tool => (
                    <span key={tool} className="bg-white/30 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold tracking-tight">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-green-600 p-8 rounded-[2rem] text-white">
                <MessageSquare className="w-10 h-10 mb-6" />
                <h3 className="text-xl font-bold mb-4">Soft Skills</h3>
                <ul className="space-y-2">
                  {INFO.softSkills.map(skill => (
                    <li key={skill} className="flex items-center gap-3 text-sm font-medium">
                      <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-2 bg-gray-900 p-8 rounded-[2rem] text-white flex flex-col md:flex-row justify-between gap-8">
                <div>
                  <Languages className="w-10 h-10 mb-6 text-red-500" />
                  <h3 className="text-xl font-bold mb-4">Languages</h3>
                  <div className="flex flex-wrap gap-4">
                    {INFO.languages.map(lang => (
                      <div key={lang} className="flex items-center gap-2">
                         <CheckCircle2 className="w-4 h-4 text-green-500" />
                         <span className="text-sm font-bold text-gray-300">{lang}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="md:border-l md:border-white/10 md:pl-8">
                  <Trophy className="w-10 h-10 mb-6 text-yellow-400" />
                  <h3 className="text-xl font-bold mb-4">Interests</h3>
                  <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                    {INFO.interests.map(i => <span key={i}>{i} •</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Contact" subtitle="Let's Work Together" />
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-1 space-y-8">
              <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-green-600 rounded-bl-[4rem] flex items-center justify-center translate-x-4 -translate-y-4 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2">
                   <Phone className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Phone</h4>
                <p className="font-bold text-lg">{INFO.contact.phone}</p>
              </div>
              
              <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-600 rounded-bl-[4rem] flex items-center justify-center translate-x-4 -translate-y-4 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2">
                   <Mail className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email</h4>
                <p className="font-bold text-sm truncate">{INFO.contact.email}</p>
              </div>

              <div className="p-8 rounded-[2rem] bg-white border border-gray-100 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-400 rounded-bl-[4rem] flex items-center justify-center translate-x-4 -translate-y-4 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2">
                   <MapPin className="w-6 h-6 text-gray-900" />
                </div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Location</h4>
                <p className="font-bold text-sm leading-relaxed">{INFO.contact.address}</p>
              </div>
            </div>

            <div className="md:col-span-2 bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <label className="block text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-3">Your Name</label>
                  <input type="text" className="w-full bg-gray-50 border-0 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-green-600 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-3">Your Email</label>
                  <input type="email" className="w-full bg-gray-50 border-0 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-red-600 outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="mb-8">
                <label className="block text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-3">Project Scope</label>
                <textarea rows={4} className="w-full bg-gray-50 border-0 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-yellow-400 outline-none transition-all" placeholder="Tell me about your project..."></textarea>
              </div>
              <button className="w-full bg-gray-900 hover:bg-black text-white py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all shadow-xl active:scale-[0.98]">
                Send Message <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* References Section */}
      <section className="py-20 px-6 bg-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]">
          <div className="grid grid-cols-6 h-full border-l border-gray-900">
            <div className="border-r border-gray-900" />
            <div className="border-r border-gray-900" />
            <div className="border-r border-gray-900" />
            <div className="border-r border-gray-900" />
            <div className="border-r border-gray-900" />
          </div>
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <SectionTitle title="References" subtitle="People who believe in me" />
          <div className="grid md:grid-cols-2 gap-8">
            {INFO.references.map((ref, idx) => (
              <div key={idx} className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 flex flex-col md:flex-row gap-8 items-start md:items-center">
                <div className="w-20 h-20 rounded-full bg-white border border-gray-200 flex items-center justify-center text-3xl font-black text-gray-200 shrink-0">
                  {ref.name[0]}
                </div>
                <div>
                   <h4 className="text-2xl font-black text-gray-900 leading-tight">{ref.name}</h4>
                   <p className="text-red-600 font-bold uppercase tracking-widest text-xs mb-4">{ref.title}</p>
                   <div className="space-y-1">
                     <p className="text-gray-500 text-sm flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {ref.phone}</p>
                     <p className="text-gray-500 text-sm flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> {ref.email}</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-bold text-lg tracking-tighter">
            Sreyvik <span className="text-red-600">Von</span>
          </div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
            © 2026 Crafted with <span className="text-red-600 animate-pulse">❤</span> in Phnom Penh
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-green-600 transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-red-600 transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
