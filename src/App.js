import React, { useState } from 'react';
import { FaGithub, FaLinkedin, FaCertificate, FaGraduationCap } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Portfolio() {
  const PROFILE = {
    name: 'Bhawna Bhauryal',
    tagline: 'Aspiring Data Scientist • Data Analyst • Data Engineer',
    intro: "Final-year Computer Science student with a 9.0 GPA and hands-on experience in backend development, real-time analytics, and machine learning. Skilled in Python, SQL, and statistical modeling to deliver data-driven insights and scalable solutions. Passionate about applying AI/ML to solve real-world problems and eager to contribute to impactful data analytics initiatives.",
    github: 'https://github.com/bhawna1224',
    linkedin: 'https://www.linkedin.com/in/bhawnabhauryal',
  };

  const EDUCATION = [
    { degree: 'B.Sc. Computer Science', school: 'Jaypee Institute of Information Technology, Noida', date: '2022 - 2026', details: 'CGPA: 9.0/10, Relevant coursework: Data Structures, Algorithms, Database Management Systems, Machine Learning, Big Data Analytics, Cloud Computing.' },
    { degree: 'Senior Secondary (XII)', school: 'Indirapuram Public School, Indirapuram', date: '2020 - 2022', details: 'Percentage: 93%, PCM with Economics' },
    { degree: 'Secondary (X)', school: 'Indirapuram Public School, Indirapuram', date: '2018 - 2020', details: 'Percentage: 95.1%' }
  ];

  const SKILLS = [
    { name: 'Python', level: 95 },
    { name: 'SQL', level: 90 },
    { name: 'C/C++', level: 85 },
    { name: 'Java', level: 80 },
    { name: 'Go', level: 70 },
    { name: 'Machine Learning', level: 85 },
    { name: 'Statistical Analysis', level: 80 },
    { name: 'AWS Tools', level: 75 },
    { name: 'Tableau', level: 80 },
    { name: 'Power BI', level: 80 },
    { name: 'Metabase', level: 75 },
    { name: 'MongoDB/MySQL', level: 80 }
  ];

  const PROJECTS = [
    { title: 'Rossmann Store Sales — Sales Forecasting Case Study', date: 'Ongoing', desc: 'End-to-end sales-forecasting solution for a multi-store retail client using the Rossmann dataset.', link: null },
    { title: 'AR Shopping App', date: 'Jan 2025 - May 2025', desc: 'Built an AR-powered app using Google ARCore.', link: 'https://github.com/bhawna1224/AR_Shopping_App.git' },
    { title: 'Sarcasm Detection', date: 'Jul 2024 - Dec 2024', desc: 'Hybrid CNN-BiLSTM model with attention mechanisms.', link: 'https://github.com/bhawna1224/Sarcasm-Detection' },
    { title: 'Emotion-Based Song Recommender', date: 'Jan 2024 - May 2024', desc: 'OpenCV-based emotion detection with music recommendation.', link: 'https://github.com/bhawna1224/emotion-based-music-recommendation-system' },
    { title: 'Other Projects', date: 'Various', desc: 'Online Examination System, Expense Tracker, Smart Scheduler', link: null },
  ];

  const CERTIFICATIONS = [
    { name: 'Deloitte Australia Technology Job Simulation on Forage - July 2025' },
    { name: 'Deloitte Australia Data Analytics Job Simulation on Forage - July 2025' },
  ];

  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={`${darkMode ? 'bg-gradient-to-br from-gray-900 via-teal-900 to-gray-800' : 'bg-gray-50'} min-h-screen text-gray-100 p-8`}>
      <header className="flex justify-between items-center mb-8">
        <motion.h1 initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-teal-300 via-cyan-400 to-blue-400">
          {PROFILE.name}
        </motion.h1>
        <div className="flex items-center space-x-4">
          <motion.a whileHover={{ scale: 1.3 }} href={PROFILE.github} target="_blank" rel="noopener noreferrer"><FaGithub size={32} /></motion.a>
          <motion.a whileHover={{ scale: 1.3 }} href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin size={32} /></motion.a>
          <button onClick={() => setDarkMode(!darkMode)} className="px-3 py-1 rounded bg-teal-700 hover:bg-teal-600">{darkMode ? 'Light' : 'Dark'}</button>
        </div>
      </header>

      <section className="text-center mb-16">
        <h2 className="text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-green-300 to-teal-400 animate-pulse">{PROFILE.tagline}</h2>
        <p className="max-w-3xl mx-auto text-lg leading-relaxed text-gray-300">{PROFILE.intro}</p>
      </section>

      <section className="mb-16 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4 text-teal-300 flex items-center gap-2"><FaGraduationCap /> Education</h2>
        <div className="space-y-4">
          {EDUCATION.map((edu, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-4 shadow-md">
              <h3 className="text-lg font-bold text-teal-300">{edu.degree}</h3>
              <p className="text-gray-300">{edu.school}</p>
              <time className="text-sm text-gray-400">{edu.date}</time>
              {edu.details && <p className="text-sm text-gray-400 mt-1">{edu.details}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-3xl font-semibold mb-6 text-center text-teal-300">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {SKILLS.map((skill, idx) => (
            <motion.div key={idx} whileHover={{ scale: 1.05 }} className="bg-gray-800 rounded-lg p-4 shadow-lg">
              <h3 className="mb-2 text-lg font-semibold">{skill.name}</h3>
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-400 to-teal-500 h-2 rounded-full" style={{ width: `${skill.level}%` }}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-3xl font-semibold mb-6 text-center text-teal-300">Projects Timeline</h2>
        <div className="relative max-w-6xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full border-l-4 border-green-400"></div>
          {PROJECTS.map((proj, idx) => (
            <motion.a key={idx} href={proj.link || '#'} target={proj.link ? "_blank" : "_self"} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.1 }} viewport={{ once: true }} className={`mb-12 flex ${idx % 2 === 0 ? 'justify-start' : 'justify-end'} w-full`}>
              <div className="bg-gray-800 rounded-xl shadow-lg p-6 w-5/12 relative hover:scale-105 transition-transform duration-300">
                <span className={`absolute ${idx % 2 === 0 ? '-right-4' : '-left-4'} top-6 w-8 h-8 rounded-full bg-green-400 border-4 border-gray-900`}></span>
                <h3 className="text-xl font-bold text-teal-300">{proj.title}</h3>
                <time className="text-sm text-gray-400">{proj.date}</time>
                <p className="mt-2 text-gray-300">{proj.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-3xl font-semibold mb-6 flex items-center gap-3 justify-center text-green-300"><FaCertificate /> Certifications</h2>
        <div className="flex flex-wrap gap-6 justify-center">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div key={idx} whileHover={{ scale: 1.15 }} className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-full shadow-xl">{cert.name}</motion.div>
          ))}
        </div>
      </section>

      <motion.a href="#contact" className="fixed bottom-6 right-6 px-6 py-3 rounded-full bg-green-500 text-white font-bold shadow-lg animate-pulse" whileHover={{ scale: 1.1 }}>Hire Me</motion.a>

      <footer className="mt-16 text-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}
