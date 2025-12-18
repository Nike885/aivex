"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    id: 1,
    name: 'SOCIAL MEDIA',
    description: 'We manage your social media presence across all platforms, creating engaging content that builds your community and drives conversions.',
    features: ['Content Creation', 'Community Management', 'Platform Strategy', 'Analytics & Reporting', 'Influencer Outreach', 'Hashtag Research'],
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e67bfe8fe5ff86611a3776_pexels-anton-8100-4132534-14.jpg',
  },
  {
    id: 2,
    name: 'SEO & CONTENT',
    description: 'We optimize your website and create valuable content that ranks on Google, drives organic traffic, and converts visitors into customers.',
    features: ['Keyword Research', 'On-Page SEO', 'Content Strategy', 'Blog Writing', 'Link Building', 'Technical SEO'],
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e67c1d61960fc9f6c6bfa8_pexels-pavel-danilyuk-800-13.jpg',
  },
  {
    id: 3,
    name: 'WEB DESIGN',
    description: 'We create beautiful, conversion-optimized websites that not only look great but drive results and grow your business.',
    features: ['Responsive Design', 'UI/UX Design', 'Conversion Optimization', 'Fast Loading', 'SEO-Friendly', 'Easy CMS'],
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/images/68e67bd33b3828759443a5af_pexels-cottonbro-6626907-15.jpg',
  },
];

const ServicesGrid = () => {
  const [activeServiceId, setActiveServiceId] = useState(1);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const activeServiceIndex = services.findIndex(s => s.id === activeServiceId);

  return (
    <section ref={sectionRef} className="bg-background py-[120px] overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-8 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
            <h2 className="font-display text-[60px] sm:text-[80px] lg:text-[120px] xl:text-[140px] leading-none text-white">
              OUR
              <span className="text-muted"> SERVICES</span>
            </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-x-10 gap-y-16 items-start"
        >
          <div className="flex flex-col">
            {services.map((service, index) => (
              <motion.button
                key={service.id}
                onMouseEnter={() => setActiveServiceId(service.id)}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="text-left py-4"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-white uppercase font-bold text-[48px] sm:text-[60px] lg:text-[80px] leading-none">
                    {service.name}
                  </h3>
                  <span className="text-muted text-base font-body">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="mt-3 h-px bg-white transition-all duration-500 ease-out" 
                     style={{ width: activeServiceId === service.id ? '100%' : '0%' }}
                />
              </motion.button>
            ))}
          </div>

          <div className="relative min-h-[400px] sm:min-h-[600px] lg:min-h-[750px] [perspective:2000px]">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="absolute inset-0 transition-all duration-700 ease-in-out"
                style={{
                  opacity: activeServiceId === service.id ? 1 : 0,
                  transform: activeServiceId === service.id
                    ? 'translateZ(0) rotateX(0) rotateY(0)'
                    : `translateZ(-200px) rotateX(${index < activeServiceIndex ? -5 : 5}deg) rotateY(${index < activeServiceIndex ? -5 : 5}deg)`,
                  pointerEvents: activeServiceId === service.id ? 'auto' : 'none',
                }}
              >
                <div className="relative w-full h-full"> 
                   <div 
                      className="w-full h-full transition-transform duration-500 ease-out"
                      style={{
                        transform: 'rotateX(8deg) rotateY(-8deg) scale(1.05)',
                      }}
                    >
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      className="object-cover rounded-[10px]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 60vw"
                    />
                    <div className="absolute inset-0 flex flex-col justify-center p-8 bg-black/60 rounded-[10px] transition-opacity duration-300">
                      <p className="text-white text-lg md:text-xl max-w-[40ch] leading-relaxed mb-6 text-center mx-auto">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-white/90 text-sm">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <span className="text-white/60">✲</span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesGrid;