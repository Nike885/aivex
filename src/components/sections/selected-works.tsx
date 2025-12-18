"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Project {
  title: string;
  category: string;
  imageSrc: string;
  href: string;
  imgAlt: string;
}

const projects: Project[] = [
  {
    title: "Reality",
    category: "Branding",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e67c5588a1c7f09b6a5756_pexels-olia-danilevich-53-12.jpg",
    href: "#",
    imgAlt: "Reality branding project - person with VR headset"
  },
  {
    title: "Headphone",
    category: "Design",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e67c1d61960fc9f6c6bfa8_pexels-pavel-danilyuk-800-13.jpg",
    href: "#",
    imgAlt: "Headphone design project - person holding headphones"
  },
  {
    title: "Command",
    category: "Strategy",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e67bfe8fe5ff86611a3776_pexels-anton-8100-4132534-14.jpg",
    href: "#",
    imgAlt: "Command strategy project"
  },
  {
    title: "Alive",
    category: "Branding",
    imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e67bd33b3828759443a5af_pexels-cottonbro-6626907-15.jpg",
    href: "#",
    imgAlt: "Alive branding project"
  }
];

const RightArrowSvg = () => (
  <svg width="24" height="24" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 4L15.29 8.29L11 12.58L9.59 11.17L12.17 8.59H0V6.59H12.17L9.59 4Z" fill="white"/>
  </svg>
);

const AnimatedArrow = () => (
  <div className="relative w-6 h-6 overflow-hidden">
    <div className="absolute inset-0 transition-transform duration-300 ease-in-out group-hover:-translate-y-full">
      <RightArrowSvg />
    </div>
    <div className="absolute inset-0 translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0">
      <RightArrowSvg />
    </div>
  </div>
);

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const isEven = index % 2 === 0;
  
  return (
    <a href={project.href} className="group block">
      <motion.div 
        className="bg-card rounded-2xl overflow-hidden will-change-transform [perspective:1200px]"
        initial={{ 
          opacity: 0, 
          x: isEven ? -50 : 50,
          y: 30,
          rotateY: isEven ? -15 : 15
        }}
        whileInView={{ 
          opacity: 1, 
          x: 0,
          y: 0,
          rotateY: 0
        }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ 
          duration: 0.8, 
          delay: index * 0.15,
          ease: [0.25, 0.1, 0.25, 1]
        }}
        whileHover={{ 
          y: -12,
          rotateY: isEven ? 5 : -5,
          rotateX: 3,
          transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
        }}
      >
        <div className="px-6 pt-5 pb-4 flex justify-between items-center bg-[#1a1a1a]">
          <div className="flex items-center space-x-2 text-foreground text-sm font-sans">
            <span>{project.title}</span>
            <span>•</span>
            <span>{project.category}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FC5F56]"></div>
            <div className="w-3 h-3 rounded-full bg-[#FDBB2D]"></div>
            <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden [perspective:1200px]">
          <motion.div
            className="absolute inset-0"
            whileHover={{ 
              scale: 1.15,
              rotateY: isEven ? 8 : -8,
              rotateX: 5,
            }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Image 
              src={project.imageSrc} 
              alt={project.imgAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 550px"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none"></div>
          <motion.div 
            className="absolute bottom-6 right-6"
            initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
            whileHover={{ 
              opacity: 1, 
              scale: 1.1,
              x: 6,
              rotate: 0
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <AnimatedArrow />
          </motion.div>
        </div>
      </motion.div>
    </a>
  );
};

export default function SelectedWorks() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className="bg-background text-foreground py-[100px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden"
        >
          <h2 className="font-display text-7xl md:text-8xl font-black text-center tracking-tighter leading-none">
            SELECTED <span className="text-[#9B9B9B]">WORKS</span>
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-between items-center text-sm text-[#9B9B9B] mt-6 font-sans"
        >
          <span>2020/25</span>
          <span>(04)</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}