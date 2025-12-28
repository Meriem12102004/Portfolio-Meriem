import React, { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, ExternalLink, ChevronDown, Terminal, Sparkles, Rocket, Code, Zap } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const labs = [
  {
    id: 1,
    title: "Lab 1 – HTML & CSS Fundamentals",
    description:
      "Conception de pages web statiques en utilisant HTML5 et CSS3, avec mise en page moderne, responsive design et bonnes pratiques d’accessibilité.",
    tech: ["HTML", "CSS", "Responsive Design"],
    github: "https://github.com/Meriem12102004/CAW-lab1",
    demo: "https://lab7-abdelouahab-mansar-g1-ddbo-b64bz7zyr.vercel.app/",
    color: "from-cyan-500 to-blue-500"
  },
  {
    id: 2,
    title: "Lab 2 – Git & GitHub Version Control",
    description:
      "Utilisation de Git pour le contrôle de version : création de dépôts, gestion des branches, commits, et collaboration via GitHub.",
    tech: ["Git", "GitHub"],
    github: "https://github.com/Meriem12102004",
    demo: null,
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    title: "Lab 3 – Node.js & NPM Basics",
    description:
      "Introduction à l’environnement Node.js, création de scripts JavaScript côté serveur et gestion des dépendances avec NPM.",
    tech: ["Node.js", "NPM", "JavaScript"],
    github: "https://github.com/Meriem12102004/CAW-Lab3-NodeJS.git",
    demo: null,
    color: "from-orange-500 to-red-500"
  },
  {
    id: 4,
    title: "Lab 4 – Unit Testing with Jest",
    description:
      "Mise en place de tests unitaires et fonctionnels avec Jest afin de vérifier la fiabilité et la qualité du code JavaScript.",
    tech: ["Jest", "Unit Testing"],
    github: "https://github.com/Meriem12102004/Caw_labs4_Abdelouahab_Mansar",
    demo: null,
    color: "from-green-500 to-emerald-500"
  },
  {
    id: 5,
    title: "Lab 5 – React Components",
    description:
      "Développement de composants React réutilisables en utilisant JSX, props et state pour créer des interfaces dynamiques.",
    tech: ["React", "JSX", "Components"],
    github: "https://github.com/Meriem12102004/lab5-react",
    demo: "https://lab5-react-hazel.vercel.app/",
    color: "from-yellow-500 to-amber-500"
  },
  {
    id: 6,
    title: "Lab 6 – React with Vite",
    description:
      "Création d’un projet React avec Vite, configuration rapide de l’environnement de développement et utilisation du hot reload.",
    tech: ["Vite", "React", "Build Tools"],
    github: "https://github.com/Meriem12102004/lab6-myfirstvite.git",
    demo: "https://caw-lab1-vl9n.vercel.app/",
    color: "from-blue-500 to-indigo-500"
  },
  {
    id: 7,
    title: "Lab 7 – Kanban Board Application",
    description:
      "Développement d’une application Kanban permettant la gestion de tâches, l’organisation des colonnes et l’interaction utilisateur.",
    tech: ["React", "Drag & Drop"],
    github: "https://github.com/Meriem12102004/lab7-Abdelouahab_Mansar_G1.git",
    demo: "https://lab7-abdelouahab-mansar-g1-ftk49ndro-meriem12102004s-projects.vercel.app/",
    color: "from-violet-500 to-purple-500"
  }
];

  const skills = [
    { name: "JavaScript ", icon: <Code className="w-6 h-6" />, level: 80, color: "bg-yellow-500" },
    { name: "React.js", icon: <Zap className="w-6 h-6" />, level: 70, color: "bg-cyan-500" },
    { name: "HTML & CSS", icon: <Terminal className="w-6 h-6" />, level: 92, color: "bg-orange-500" },
    { name: "Vite", icon: <Rocket className="w-6 h-6" />, level: 67, color: "bg-purple-500" },
    { name: "Git & GitHub", icon: <Github className="w-6 h-6" />, level: 75, color: "bg-gray-500" },
  ];

  return (
    <div className="bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div 
          className="absolute w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{
            left: `${mousePosition.x - 200}px`,
            top: `${mousePosition.y - 200}px`,
            transition: 'all 0.3s ease-out'
          }}
        />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />
      </div>

      {/* Floating Navigation */}
      <nav className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 bg-white/5 backdrop-blur-xl rounded-full px-8 py-4 border border-white/10">
        <div className="flex gap-8">
          {['Accueil', 'Projets', 'Compétences', 'Contact'].map((item, idx) => (
            <button
              key={item}
              onClick={() => scrollToSection(['home', 'projects', 'skills', 'contact'][idx])}
              className="text-sm font-medium hover:text-cyan-400 transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 z-10">
        <div className={`max-w-5xl mx-auto text-center transition-all duration-1000 ${isVisible.home ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Photo de profil */}
          <div className="relative inline-block mb-12 group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full blur-2xl opacity-70 group-hover:opacity-100 transition-opacity animate-pulse" />
            <div className="relative w-48 h-48 md:w-56 md:h-56 mx-auto rounded-full overflow-hidden border-4 border-white/20 group-hover:border-white/40 transition-all group-hover:scale-105">
              <img 
                  src="/photo.jpg"
                  alt="Photo de profil"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
               />

            </div>
          </div>

          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 blur-2xl opacity-50 animate-pulse" />
            <h1 className="relative text-7xl md:text-9xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Salut, je suis Meriem
            </h1>
          </div>
          
          <div className="mb-6 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-400" />
            <p className="text-xl md:text-2xl text-gray-400 font-light tracking-wider">
              Développeur React Junior
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400" />
          </div>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-12 leading-relaxed">
            Étudiant en M1 STIC passionné par le développement web moderne. Spécialisé en React et JavaScript, je crée des applications web interactives et performantes. Toujours à la recherche de nouveaux défis techniques pour améliorer mes compétences.
          </p>

          <div className="flex gap-6 justify-center items-center flex-wrap">
            <button
              onClick={() => scrollToSection('projects')}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full font-semibold overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Découvrir mes projets
                <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>

            <a
              href="https://github.com/Meriem12102004"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-white/20 hover:border-cyan-400 rounded-full font-semibold backdrop-blur-sm transition-all hover:scale-105"
            >
              Voir GitHub
            </a>
          </div>

          <button
            onClick={() => scrollToSection('projects')}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ChevronDown className="w-8 h-8 text-gray-400" />
          </button>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative min-h-screen py-32 px-4 z-10">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-20 transition-all duration-1000 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl md:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Projets Réalisés
              </span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Une collection de mes meilleurs travaux développés durant ma formation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {labs.map((lab, idx) => (
              <div
                key={lab.id}
                className={`group relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 hover:scale-105 ${
                  isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${lab.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity`} />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${lab.color} flex items-center justify-center text-2xl font-bold`}>
                      {lab.id}
                    </div>
                    <div className="flex gap-3">
                      <a
                        href={lab.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                      {lab.demo && (
                        <a
                          href={lab.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    {lab.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {lab.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {lab.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-white/5 text-sm font-medium border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative min-h-screen py-32 px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-20 transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl md:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Compétences et Technologies
              </span>
            </h2>
            <p className="text-gray-400 text-xl">
              Technologies et outils que je maîtrise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, idx) => (
              <div
                key={skill.name}
                className={`group relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-500 ${
                  isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 ${skill.color} rounded-xl flex items-center justify-center`}>
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold">{skill.name}</h3>
                </div>

                <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`absolute inset-y-0 left-0 ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: isVisible.skills ? `${skill.level}%` : '0%' }}
                  />
                </div>
                <p className="text-right text-gray-400 text-sm mt-2">{skill.level}%</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative min-h-screen flex items-center justify-center px-4 z-10 py-32">
        <div className={`max-w-4xl mx-auto w-full transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Travaillons Ensemble
              </span>
            </h2>
            <p className="text-gray-400 text-xl">
              Vous avez un projet en tête ? Contactez-moi !
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: <Mail className="w-8 h-8" />, title: "Email", value: "meriem.abdelouahab@univ-constantine2.dz", link: "mailto:meriem.abdelouahab@univ-constantine2.dz", color: "from-cyan-500 to-blue-500" },
              { icon: <Github className="w-8 h-8" />, title: "GitHub", value: "@Meriem12102004", link: "https://github.com/Meriem12102004", color: "from-purple-500 to-pink-500" },
              { icon: <Linkedin className="w-8 h-8" />, title: "LinkedIn", value: "Meriem Abdelouahab", link: "https://www.linkedin.com/in/meriem-abdelouahab-5b1a123a1/", color: "from-blue-500 to-cyan-500" }
            ].map((contact) => (
              <a
                key={contact.title}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all hover:scale-105"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`} />
                <div className="relative z-10 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-4 group-hover:scale-110 transition-transform">
                    {contact.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{contact.title}</h3>
                  <p className="text-gray-400">{contact.value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/10">
            <h3 className="text-3xl font-bold mb-8 text-center">Envoyez un message</h3>
          <form
  action="https://formspree.io/f/xdaogzar"  
  method="POST"
  target="_blank"
  className="space-y-6"
>
  <input
    type="text"
    name="name"
    placeholder="Votre nom"
    required
    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-cyan-400 transition-colors placeholder-gray-500"
  />

  <input
    type="email"
    name="email"
    placeholder="Votre email"
    required
    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-cyan-400 transition-colors placeholder-gray-500"
  />

  <textarea
    name="message"
    placeholder="Votre message"
    rows="5"
    required
    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-cyan-400 transition-colors resize-none placeholder-gray-500"
  />

  <button
    type="submit"
    className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-bold hover:scale-105 transition-transform"
  >
    Envoyer le Message
  </button>
</form>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-gray-400">
        <p className="mb-2">© 2025 Meriem Abdelouahab • Développé avec React + Vite</p>
        <p className="text-sm">M1 STIC - Web Application Design</p>
      </footer>
    </div>
  );
};

export default Portfolio;