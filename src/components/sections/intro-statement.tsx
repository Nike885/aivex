"use client";

import React from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const InstagramIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" className="w-full h-full">
    <path d="M11.92,2.5H4.08A1.58,1.58,0,0,0,2.5,4.08v7.84A1.58,1.58,0,0,0,4.08,13.5h7.84A1.58,1.58,0,0,0,13.5,11.92V4.08A1.58,1.58,0,0,0,11.92,2.5ZM8,11a3,3,0,1,1,3-3A3,3,0,0,1,8,11Zm3.43-6.57a.71.71,0,1,1,.71-.71A.71.71,0,0,1,11.43,4.43Z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" className="w-full h-full">
    <path d="M12.93,2.5H11.52l-3,3.78L4.83,2.5H2.5l4.3,6.2L2.5,13.5H3.91l3.3-4.14L11,13.5h2.33l-4.63-6.65Z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" className="w-full h-full">
    <path d="M12,2.5H4A1.5,1.5,0,0,0,2.5,4v8A1.5,1.5,0,0,0,4,13.5h8A1.5,1.5,0,0,0,13.5,12V4A1.5,1.5,0,0,0,12,2.5ZM5.7,11.25H4.2V6.25H5.7Zm-.75-5.69a.78.78,0,1,1,.78-.78.78.78,0,0,1-.78.78ZM11.25,11.25h-1.5V8.81c0-.58,0-1.33-.81-1.33s-.94.63-.94,1.29v2.48H6.5V6.25h1.44V6.9h0a1.59,1.59,0,0,1,1.43-.75c1.53,0,1.81,1,1.81,2.32Z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 16 16" fill="currentColor" className="w-full h-full">
    <path d="M14.54,6.2a1.36,1.36,0,0,0-.94-.94C12.75,5,8,5,8,5s-4.75,0-5.6.26a1.36,1.36,0,0,0-.94.94A14.38,14.38,0,0,0,1.2,8a14.38,14.38,0,0,0,.26,1.8,1.36,1.36,0,0,0,.94.94C3.25,11,8,11,8,11s4.75,0,5.6-.26a1.36,1.36,0,0,0,.94-.94A14.38,14.38,0,0,0,14.76,8,14.38,14.38,0,0,0,14.54,6.2ZM7.06,9.55V6.45L9.69,8Z" />
  </svg>
);

const SocialLink = ({ href, Icon, small }: { href: string; Icon: React.FC, small?: boolean }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative w-12 h-12 flex items-center justify-center p-3.5 border border-white/20 rounded-full transition-all duration-300 ease-in-out hover:border-white hover:-translate-y-1"
  >
    <div className={`relative w-full h-full overflow-hidden`}>
        <div className="h-full flex items-center justify-center text-white">
          <div className={small ? 'w-4/5 h-4/5' : 'w-full h-full'}>
            <Icon />
          </div>
        </div>
    </div>
  </a>
);

const InlineImage = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative inline-block align-middle w-[100px] h-[100px] md:w-[120px] md:h-[120px] mx-2 md:mx-3">
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt="Showcase image"
          width={120}
          height={120}
          className={`absolute inset-0 w-full h-full rounded-lg object-cover transition-opacity duration-500 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
};

const IntroStatement = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    const images1 = [
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4cc0bbbbf67d5c19096_Frame_207-4.jpg",
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4cc4d90fa1ea35bd85b_Frame_2011-5.jpg",
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4ccfb33797fcd6fa643_Frame_205-8.jpg",
    ];
    const images2 = [
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4cc4a870692531b365a_Frame_201-9.jpg",
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4cb2dc05788f026444b_Frame_204-10.jpg",
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e5b4ccf5353269f85daed4_Frame_203-11.jpg",
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.25, 0.1, 0.25, 1],
            },
        },
    };

    return (
        <section className="bg-background" ref={sectionRef}>
            <div className="px-10">
                <div className="max-w-[1600px] mx-auto">
                    <div className="py-32 relative">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={isInView ? { scale: 1 } : { scale: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="absolute top-0 left-0 w-3 h-3 bg-white"
                        ></motion.div>
                        <motion.div
                            className="text-center"
                            variants={containerVariants}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                        >
                            <motion.h2 variants={itemVariants} className="font-display text-white text-[clamp(3rem,8vw,80px)] md:text-[80px] font-black leading-[1.1] tracking-[-0.01em] flex flex-wrap items-center justify-center gap-x-2 md:gap-x-4 uppercase">
                                WE <InlineImage images={images1} /> HELP AMBITIOUS
                            </motion.h2>
                            <motion.h2 variants={itemVariants} className="font-display text-white text-[clamp(3rem,8vw,80px)] md:text-[80px] font-black leading-[1.1] tracking-[-0.01em] uppercase">
                                BRANDS STAND OUT
                            </motion.h2>
                            <motion.h2 variants={itemVariants} className="font-display text-white text-[clamp(3rem,8vw,80px)] md:text-[80px] font-black leading-[1.1] tracking-[-0.01em] uppercase">
                                THROUGH <span className="text-[#666666]">BOLD DESIGN</span>
                            </motion.h2>
                            <motion.h2 variants={itemVariants} className="font-display text-white text-[clamp(3rem,8vw,80px)] md:text-[80px] font-black leading-[1.1] tracking-[-0.01em] flex flex-wrap items-center justify-center gap-x-2 md:gap-x-4 uppercase">
                                AND SMART <InlineImage images={images2} /> <span className="text-[#666666]">DIGITAL</span>
                            </motion.h2>
                            <motion.h2 variants={itemVariants} className="font-display text-white text-[clamp(3rem,8vw,80px)] md:text-[80px] font-black leading-[1.1] tracking-[-0.01em] uppercase">
                                <span className="text-[#666666]">STRATEGIES.</span>
                            </motion.h2>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="mt-20 max-w-[600px] mx-auto"
                        >
                            <p className="text-base text-center text-white">
                                We are a digital marketing agency focused on helping businesses grow their online presence. Through data-driven strategies, creative content, and innovative campaigns, we build digital marketing solutions that drive engagement, conversions, and measurable growth.
                            </p>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                            transition={{ duration: 0.8, delay: 1 }}
                            className="mt-8 flex justify-center items-center gap-10"
                        >
                            <div className="flex items-center gap-4">
                                <SocialLink href="https://www.instagram.com/" Icon={InstagramIcon} />
                                <SocialLink href="https://www.x.com/" Icon={XIcon} small={true}/>
                                <SocialLink href="https://www.linkedin.com/" Icon={LinkedinIcon} />
                                <SocialLink href="https://www.youtube.com/" Icon={YouTubeIcon} />
                            </div>
                            <a href="#" className="inline-block relative bg-white text-black py-[18px] px-10 rounded-full font-medium text-base transition-transform duration-300 hover:scale-[1.05] shadow-md hover:shadow-lg">
                                Get in touch
                            </a>
                        </motion.div>
                        
                        <div className="h-px bg-white/10 mt-32"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IntroStatement;