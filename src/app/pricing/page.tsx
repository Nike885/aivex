"use client";

import Navigation from '@/components/sections/navigation';
import Footer from '@/components/sections/footer';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, ArrowRight, Zap, Rocket, Crown } from 'lucide-react';

export default function Pricing() {
  const heroRef = useRef(null);
  const pricingRef = useRef(null);
  const faqRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const pricingInView = useInView(pricingRef, { once: true, amount: 0.2 });
  const faqInView = useInView(faqRef, { once: true, amount: 0.2 });

  const plans = [
    {
      name: "Starter",
      icon: Zap,
      price: "$599",
      period: "per month",
      description: "Perfect for small businesses getting started with digital marketing",
      features: [
        "Social Media Management (3 platforms)",
        "Content Creation (8 posts/month)",
        "Basic Analytics & Reporting",
        "Email Marketing Support",
        "Monthly Strategy Call",
        "Community Management",
        "Hashtag Research",
        "Basic Graphic Design"
      ],
      popular: false,
      cta: "Get Started"
    },
    {
      name: "Growth",
      icon: Rocket,
      price: "$999",
      period: "per month",
      description: "Ideal for growing businesses ready to scale their online presence",
      features: [
        "Social Media Management (5 platforms)",
        "Content Creation (16 posts/month)",
        "Advanced Analytics & Reporting",
        "Email Marketing Campaigns",
        "Bi-weekly Strategy Calls",
        "Community Management",
        "Influencer Outreach",
        "Advanced Graphic Design",
        "Video Content Creation",
        "SEO Optimization",
        "Google Ads Management",
        "Conversion Tracking"
      ],
      popular: true,
      cta: "Most Popular"
    },
    {
      name: "Enterprise",
      icon: Crown,
      price: "Custom",
      period: "pricing",
      description: "Comprehensive solution for established brands with complex needs",
      features: [
        "Unlimited Social Media Platforms",
        "Unlimited Content Creation",
        "Dedicated Account Manager",
        "Custom Analytics Dashboard",
        "Weekly Strategy Calls",
        "24/7 Community Management",
        "Influencer Partnerships",
        "Premium Design Services",
        "Video Production",
        "Full SEO & SEM Management",
        "Marketing Automation",
        "Custom Integrations",
        "Priority Support",
        "White-label Options"
      ],
      popular: false,
      cta: "Contact Sales"
    }
  ];

  const addOns = [
    { name: "Additional Social Platform", price: "$299/month" },
    { name: "Extra Content Posts", price: "$50/post" },
    { name: "Video Production", price: "$500/video" },
    { name: "Website Design", price: "$3,500 one-time" },
    { name: "Brand Identity Design", price: "$2,500 one-time" },
    { name: "PPC Campaign Management", price: "$500/month + ad spend" }
  ];

  const faqs = [
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your subscription at any time. There are no long-term contracts or cancellation fees."
    },
    {
      question: "What's included in the content creation?",
      answer: "Content creation includes copywriting, graphic design, image sourcing, and scheduling across your chosen platforms."
    },
    {
      question: "Do you work with businesses in my industry?",
      answer: "Yes! We work with businesses across various industries including e-commerce, SaaS, healthcare, real estate, and more."
    },
    {
      question: "How quickly will I see results?",
      answer: "Most clients see initial results within 30-60 days. However, significant growth typically occurs after 3-6 months of consistent strategy execution."
    },
    {
      question: "Can I upgrade or downgrade my plan?",
      answer: "Absolutely! You can change your plan at any time. Changes take effect at the start of your next billing cycle."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers. Enterprise clients can also set up invoicing."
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
                PRICING <span className="text-[#9B9B9B]">PLANS</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                Choose the perfect plan for your business. All plans include our core digital marketing services 
                with the flexibility to scale as you grow.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section ref={pricingRef} className="px-4 sm:px-6 md:px-8 lg:px-10 pb-20">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan, index) => {
                const Icon = plan.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={pricingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`relative bg-black/40 border rounded-lg p-8 ${
                      plan.popular 
                        ? 'border-white/30 scale-105 shadow-2xl' 
                        : 'border-white/10 hover:border-white/20'
                    } transition-all duration-300`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span className="bg-white text-black px-4 py-1 rounded-full text-xs font-bold uppercase">
                          Most Popular
                        </span>
                      </div>
                    )}
                    
                    <div className="mb-6">
                      <div className="w-12 h-12 mb-4 flex items-center justify-center bg-white/5 rounded-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-display text-white text-2xl font-black mb-2">
                        {plan.name}
                      </h3>
                      <p className="text-white/60 text-sm mb-4">
                        {plan.description}
                      </p>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="font-display text-white text-4xl font-black">
                          {plan.price}
                        </span>
                        <span className="text-white/60 text-sm">
                          {plan.period}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                          <span className="text-white/80 text-sm">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={plan.name === "Enterprise" ? "/contact" : "/contact"}
                      className={`block w-full text-center py-4 px-6 rounded-lg font-medium transition-all duration-300 ${
                        plan.popular
                          ? 'bg-white text-black hover:bg-white/90'
                          : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                      }`}
                    >
                      {plan.cta}
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Add-ons Section */}
        <section className="py-20 px-4 sm:px-6 md:px-8 lg:px-10 bg-black/30">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-white text-[clamp(2.5rem,6vw,64px)] md:text-[64px] font-black leading-[1.1] tracking-[-0.02em] mb-4">
                ADD-ON <span className="text-[#9B9B9B]">SERVICES</span>
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                Enhance your plan with additional services tailored to your needs
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {addOns.map((addon, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-black/40 border border-white/10 rounded-lg p-6 hover:border-white/20 transition-all duration-300"
                >
                  <h4 className="font-display text-white text-lg font-black mb-2">
                    {addon.name}
                  </h4>
                  <p className="text-white/70 text-sm">
                    {addon.price}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section ref={faqRef} className="py-20 px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={faqInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="font-display text-white text-[clamp(2.5rem,6vw,64px)] md:text-[64px] font-black leading-[1.1] tracking-[-0.02em] mb-4">
                FREQUENTLY <span className="text-[#9B9B9B]">ASKED QUESTIONS</span>
              </h2>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={faqInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-black/40 border border-white/10 rounded-lg p-6"
                >
                  <h3 className="font-display text-white text-lg font-black mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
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
                READY TO GET <span className="text-[#9B9B9B]">STARTED?</span>
              </h2>
              <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8">
                Have questions about our pricing? Let's discuss the best plan for your business.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-black py-4 px-10 rounded-full font-medium text-base transition-transform duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Contact Us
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

