"use client";

import Navigation from '@/components/sections/navigation';
import Footer from '@/components/sections/footer';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { ExternalLink, ArrowRight } from 'lucide-react';

export default function Projects() {
  const heroRef = useRef(null);
  const projectsRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const projectsInView = useInView(projectsRef, { once: true, amount: 0.2 });

  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "Web Development",
      description: "A modern e-commerce solution with seamless checkout experience and advanced product filtering.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4ccac2cf7d73e6dd7fd_Frame_2010-1.jpg",
      link: "#",
      tags: ["React", "Next.js", "E-commerce"]
    },
    {
      id: 2,
      title: "Brand Identity Design",
      category: "Branding",
      description: "Complete brand identity redesign for a tech startup, including logo, color palette, and visual guidelines.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4cc30881c9c025db6c8_Frame_206-2.jpg",
      link: "#",
      tags: ["Branding", "Identity", "Design System"]
    },
    {
      id: 3,
      title: "Mobile App UI/UX",
      category: "Mobile Design",
      description: "Intuitive mobile application design with focus on user experience and accessibility.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4cbe8a32c72eb5946ef_Frame_209-3.jpg",
      link: "#",
      tags: ["UI/UX", "Mobile", "Figma"]
    },
    {
      id: 4,
      title: "Corporate Website",
      category: "Web Design",
      description: "Responsive corporate website with modern design and optimized performance.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4cc0bbbbf67d5c19096_Frame_207-4.jpg",
      link: "#",
      tags: ["Web Design", "Responsive", "CMS"]
    },
    {
      id: 5,
      title: "SaaS Dashboard",
      category: "Web Development",
      description: "Complex dashboard interface with real-time analytics and data visualization.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4cc4d90fa1ea35bd85b_Frame_2011-5.jpg",
      link: "#",
      tags: ["React", "TypeScript", "Charts"]
    },
    {
      id: 6,
      title: "Marketing Campaign",
      category: "Digital Marketing",
      description: "Comprehensive digital marketing campaign with social media strategy and content creation.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4cb3de83f373cbcea71_Frame_2012-6.jpg",
      link: "#",
      tags: ["Marketing", "Social Media", "Content"]
    }
  ];

  const categories = ["All", "Web Development", "Branding", "Mobile Design", "Web Design", "Digital Marketing"];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative pt-32 pb-20 px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-center mb-16"
            >
              <h1 className="font-display text-white text-[clamp(3rem,8vw,96px)] md:text-[96px] font-black leading-[1.1] tracking-[-0.02em] mb-6">
                OUR <span className="text-[#9B9B9B]">PROJECTS</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Explore our portfolio of innovative projects that showcase our expertise in design, 
                development, and digital strategy.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="px-4 sm:px-6 md:px-8 lg:px-10 mb-12">
          <div className="max-w-[1600px] mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-white text-black"
                      : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section ref={projectsRef} className="px-4 sm:px-6 md:px-8 lg:px-10 pb-20">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={projectsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="group relative bg-black/40 border border-white/10 rounded-lg overflow-hidden hover:border-white/20 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <ExternalLink className="w-5 h-5 text-black" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="text-white/50 text-xs font-medium uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-display text-white text-2xl font-black mb-3 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-white/10 text-white/70 text-xs rounded-full border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 md:px-8 lg:px-10 bg-black/30">
          <div className="max-w-[1600px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-white text-[clamp(2.5rem,6vw,64px)] md:text-[64px] font-black leading-[1.1] tracking-[-0.02em] mb-6">
                READY TO START <span className="text-[#9B9B9B]">YOUR PROJECT?</span>
              </h2>
              <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8">
                Let's collaborate and bring your vision to life with innovative design and cutting-edge technology.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-black py-4 px-10 rounded-full font-medium text-base transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
