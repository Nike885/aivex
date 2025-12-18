"use client";

import Navigation from '@/components/sections/navigation';
import Footer from '@/components/sections/footer';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const heroRef = useRef(null);
  const formRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const formInView = useInView(formRef, { once: true, amount: 0.2 });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "hello@aivexstudios.com",
      link: "mailto:hello@aivexstudios.com"
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Los Angeles, CA",
      link: "#"
    }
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
                GET IN <span className="text-[#9B9B9B]">TOUCH</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section ref={formRef} className="px-4 sm:px-6 md:px-8 lg:px-10 pb-20">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={formInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="font-display text-white text-3xl md:text-4xl font-black mb-4">
                    LET'S <span className="text-[#9B9B9B]">CONNECT</span>
                  </h2>
                  <p className="text-white/70 text-base leading-relaxed">
                    Whether you have a question about our services, pricing, or anything else, 
                    our team is ready to answer all your questions.
                  </p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <motion.a
                        key={index}
                        href={info.link}
                        initial={{ opacity: 0, y: 20 }}
                        animate={formInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="flex items-start gap-4 p-4 bg-black/40 border border-white/10 rounded-lg hover:border-white/20 transition-all duration-300 group"
                      >
                        <div className="w-12 h-12 flex items-center justify-center bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-display text-white text-lg font-black mb-1">
                            {info.title}
                          </h3>
                          <p className="text-white/70 text-sm">
                            {info.content}
                          </p>
                        </div>
                      </motion.a>
                    );
                  })}
                </div>

                <div className="pt-8 border-t border-white/10">
                  <p className="text-white/60 text-sm mb-4">Follow us</p>
                  <div className="flex gap-4">
                    <a
                      href="https://www.instagram.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M11.92,2.5H4.08A1.58,1.58,0,0,0,2.5,4.08v7.84A1.58,1.58,0,0,0,4.08,13.5h7.84A1.58,1.58,0,0,0,13.5,11.92V4.08A1.58,1.58,0,0,0,11.92,2.5ZM8,11a3,3,0,1,1,3-3A3,3,0,0,1,8,11Zm3.43-6.57a.71.71,0,1,1,.71-.71A.71.71,0,0,1,11.43,4.43Z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.x.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M12.93,2.5H11.52l-3,3.78L4.83,2.5H2.5l4.3,6.2L2.5,13.5H3.91l3.3-4.14L11,13.5h2.33l-4.63-6.65Z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.linkedin.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M12,2.5H4A1.5,1.5,0,0,0,2.5,4v8A1.5,1.5,0,0,0,4,13.5h8A1.5,1.5,0,0,0,13.5,12V4A1.5,1.5,0,0,0,12,2.5ZM5.7,11.25H4.2V6.25H5.7Zm-.75-5.69a.78.78,0,1,1,.78-.78.78.78,0,0,1-.78.78ZM11.25,11.25h-1.5V8.81c0-.58,0-1.33-.81-1.33s-.94.63-.94,1.29v2.48H6.5V6.25h1.44V6.9h0a1.59,1.59,0,0,1,1.43-.75c1.53,0,1.81,1,1.81,2.32Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={formInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="lg:col-span-2"
              >
                <div className="bg-black/40 border border-white/10 rounded-lg p-8 md:p-12">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <CheckCircle2 className="w-16 h-16 text-white mx-auto mb-4" />
                      <h3 className="font-display text-white text-2xl font-black mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-white/70">
                        Thank you for reaching out. We'll get back to you soon.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-white text-sm font-medium mb-2">
                            Name *
                          </label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:border-white/30"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-white text-sm font-medium mb-2">
                            Email *
                          </label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:border-white/30"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-white text-sm font-medium mb-2">
                          Company
                        </label>
                        <Input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:border-white/30"
                          placeholder="Your company name"
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-white text-sm font-medium mb-2">
                          Subject *
                        </label>
                        <Input
                          id="subject"
                          name="subject"
                          type="text"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:border-white/30"
                          placeholder="What's this about?"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-white text-sm font-medium mb-2">
                          Message *
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          rows={6}
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:border-white/30 resize-none"
                          placeholder="Tell us about your project..."
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-white text-black hover:bg-white/90 font-medium py-6 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                            Sending...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            Send Message
                            <Send className="w-4 h-4" />
                          </span>
                        )}
                      </Button>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Map Section Placeholder */}
        <section className="px-4 sm:px-6 md:px-8 lg:px-10 pb-20">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-black/40 border border-white/10 rounded-lg p-12 text-center"
            >
              <MapPin className="w-12 h-12 text-white/50 mx-auto mb-4" />
              <h3 className="font-display text-white text-2xl font-black mb-2">
                Visit Us
              </h3>
              <p className="text-white/70">
                Los Angeles, California
              </p>
              <p className="text-white/50 text-sm mt-2">
                (Map integration can be added here)
              </p>
            </motion.div>
        </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
