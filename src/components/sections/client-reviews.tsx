"use client";

import Image from 'next/image';
import { Star } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  {
    heading: "Remarkable Creative Vision",
    text: "They perfectly understood our brand and turned our ideas into a stunning website. Every detail reflects our identity and connects deeply with our audience.",
    avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/icons/68e6b4f8554c7d3dc652efaf_client-01-1.jpg",
    name: "Olivia Parker",
    title: "Brand Manager",
  },
  {
    heading: "Inspiring Digital Expertise",
    text: "Their strategic thinking and creative execution transformed our project into something truly impactful. The results exceeded expectations and inspired our internal team.",
    avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/icons/68e6b4f805fac36838b9cff1_client-03-2.jpg",
    name: "David Miller",
    title: "Marketing Director",
  },
  {
    heading: "Brilliant Design Approach",
    text: "They brought clarity and sophistication to our brand. The final website feels powerful, authentic, and well-structured—a true reflection of our company’s vision.",
    avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/icons/68e6b4f82e0a08bfeb4e2e58_client-02-3.jpg",
    name: "Daniel Roberts",
    title: "CEO",
  },
];

const ratingAvatars = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/icons/68e6b4f8554c7d3dc652efaf_client-01-1.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/icons/68e6b4f82e0a08bfeb4e2e58_client-02-3.jpg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/icons/68e6b4f805fac36838b9cff1_client-03-2.jpg",
];

const quoteIconUrl = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/svgs/68e6b5e83bcc128d04e7f7eb_quote-icon-8.svg";

const ClientReviews = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

    return (
        <section ref={sectionRef} className="bg-black py-[100px]">
            <div className="container mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-center text-center"
                >
                    <h2 className="font-display text-5xl md:text-6xl lg:text-[96px] leading-none mb-8">
                        CLIENT <span className="text-[#808080]">REVIEWS</span>
                    </h2>
                    
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col items-center gap-2"
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-4">
                                {ratingAvatars.map((avatar, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                                    >
                                        <Image
                                            src={avatar}
                                            alt={`Review Client ${index + 1}`}
                                            width={40}
                                            height={40}
                                            className="rounded-full border-2 border-black"
                                            style={{ zIndex: ratingAvatars.length - index }}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-gold" fill="currentColor" />
                                ))}
                            </div>
                            <span className="text-sm font-medium text-white">4.9/5</span>
                        </div>
                        <p className="text-sm text-muted">Trusted by 100+ partners</p>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-16"
                >
                    <div className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.name}
                                initial={{ opacity: 0, x: 50 }}
                                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                                className="relative flex-none w-[380px] bg-card rounded-[20px] p-10 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.02]"
                            >
                                <Image
                                    src={quoteIconUrl}
                                    alt="Quote"
                                    width={48}
                                    height={38}
                                    className="absolute top-10 left-10 opacity-10"
                                />
                                <div className="flex-grow pt-12">
                                    <h3 className="font-display text-2xl mb-4 text-white relative">{testimonial.heading}</h3>
                                    <p className="text-lg leading-[1.6] text-white relative">
                                        {testimonial.text}
                                    </p>
                                </div>
                                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-border">
                                    <Image
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        width={48}
                                        height={48}
                                        className="rounded-full"
                                    />
                                    <div>
                                        <p className="font-semibold text-white">{testimonial.name}</p>
                                        <p className="text-sm text-muted">{testimonial.title}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="flex-none w-[380px] bg-card rounded-[20px] p-10 flex flex-col justify-between transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.02]"
                        >
                           <div>
                             <h3 className="font-display text-2xl mb-4 text-white">Aivex Studios</h3>
                             <p className="text-lg leading-[1.6] text-muted">
                                We've helped 50+ businesses grow their online presence with data-driven marketing strategies that deliver real results.
                             </p>
                           </div>
                           <a href="#" className="inline-block mt-8 bg-primary text-primary-foreground rounded-full px-10 py-4 text-center font-medium w-fit text-base">
                               CONTACT US
                           </a>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ClientReviews;