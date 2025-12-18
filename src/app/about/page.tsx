"use client";

import Navigation from '@/components/sections/navigation';
import Footer from '@/components/sections/footer';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Award, Users, Target, Lightbulb, Heart } from 'lucide-react';

export default function About() {
  const heroRef = useRef(null);
  const valuesRef = useRef(null);
  const storyRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const valuesInView = useInView(valuesRef, { once: true, amount: 0.2 });
  const storyInView = useInView(storyRef, { once: true, amount: 0.2 });

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "We push boundaries and explore new possibilities in every project we undertake."
    },
    {
      icon: Target,
      title: "Results Driven",
      description: "Every design decision is backed by data and focused on achieving measurable outcomes."
    },
    {
      icon: Heart,
      title: "Client Centric",
      description: "Your success is our success. We build lasting partnerships, not just projects."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in design, development, and client service."
    }
  ];

  const milestones = [
    { year: "2020", title: "Founded", description: "Started with a vision to help businesses grow online" },
    { year: "2022", title: "Expansion", description: "Grew to a team of marketing specialists and designers" },
    { year: "2024", title: "Growth", description: "Helped 50+ businesses achieve their digital marketing goals" },
    { year: "2025", title: "Innovation", description: "Leading with data-driven marketing strategies" }
  ];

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
                ABOUT <span className="text-[#9B9B9B]">US</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                We are a digital agency focused on crafting immersive experiences that connect brands with people. 
                Through strategy, design, and innovation, we build digital identities that inspire, engage, and drive growth.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section ref={storyRef} className="py-20 px-4 sm:px-6 md:px-8 lg:px-10 bg-black/30">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={storyInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="font-display text-white text-[clamp(2.5rem,6vw,64px)] md:text-[64px] font-black leading-[1.1] tracking-[-0.02em] mb-12 text-center">
                OUR <span className="text-[#9B9B9B]">STORY</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                <div>
                  <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6">
                    Aivex Studios was founded with a mission to help businesses succeed in the digital landscape. 
                    We combine data-driven strategies with creative excellence to deliver measurable results for our clients. 
                    What started as a passion for digital marketing has grown into a full-service agency.
                  </p>
                  <p className="text-white/80 text-base md:text-lg leading-relaxed">
                    We specialize in social media management, content creation, SEO, paid advertising, and web design. 
                    Our approach combines data analytics with creative storytelling, ensuring every campaign delivers 
                    both engagement and measurable ROI for our clients.
                  </p>
                </div>
                <div>
                  <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6">
                    We believe in the power of digital marketing to transform businesses and drive growth. 
                    Our team of marketers, designers, and strategists work collaboratively to create campaigns 
                    that resonate with your audience and deliver measurable results.
                  </p>
                  <p className="text-white/80 text-base md:text-lg leading-relaxed">
                    Today, we continue to stay ahead of digital trends, leverage new platforms, and create marketing 
                    strategies that not only look great but drive conversions and business growth.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section ref={valuesRef} className="py-20 px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-white text-[clamp(2.5rem,6vw,64px)] md:text-[64px] font-black leading-[1.1] tracking-[-0.02em] mb-4">
                OUR <span className="text-[#9B9B9B]">VALUES</span>
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-black/40 border border-white/10 rounded-lg p-8 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="w-12 h-12 mb-6 flex items-center justify-center bg-white/5 rounded-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-display text-white text-2xl font-black mb-3">
                      {value.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Milestones Section */}
        <section className="py-20 px-4 sm:px-6 md:px-8 lg:px-10 bg-black/30">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="font-display text-white text-[clamp(2.5rem,6vw,64px)] md:text-[64px] font-black leading-[1.1] tracking-[-0.02em] mb-4">
                OUR <span className="text-[#9B9B9B]">JOURNEY</span>
              </h2>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-white/10"></div>
                <div className="space-y-12">
                  {milestones.map((milestone, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="relative pl-24"
                    >
                      <div className="absolute left-6 top-0 w-4 h-4 bg-white rounded-full border-4 border-[#0A0A0A]"></div>
                      <div className="mb-2">
                        <span className="font-display text-white text-3xl font-black">{milestone.year}</span>
                        <h3 className="font-display text-white text-xl font-black mt-1">{milestone.title}</h3>
                      </div>
                      <p className="text-white/70 text-base leading-relaxed">
                        {milestone.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="font-display text-white text-5xl md:text-6xl font-black mb-2">15+</div>
                <div className="text-white/60 text-sm md:text-base">Years Experience</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="font-display text-white text-5xl md:text-6xl font-black mb-2">80+</div>
                <div className="text-white/60 text-sm md:text-base">Projects Delivered</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="font-display text-white text-5xl md:text-6xl font-black mb-2">35+</div>
                <div className="text-white/60 text-sm md:text-base">Global Brands</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="font-display text-white text-5xl md:text-6xl font-black mb-2">98%</div>
                <div className="text-white/60 text-sm md:text-base">Client Satisfaction</div>
              </motion.div>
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
                LET'S WORK <span className="text-[#9B9B9B]">TOGETHER</span>
              </h2>
              <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8">
                Ready to transform your digital presence? Get in touch and let's create something amazing.
              </p>
              <a
                href="/contact"
                className="inline-block bg-white text-black py-4 px-10 rounded-full font-medium text-base transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Get Started
              </a>
            </motion.div>
        </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
