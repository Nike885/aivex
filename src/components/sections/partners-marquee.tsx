"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const partnerLogos = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/svgs/68e65fab33918fac63dabb8e_logoipsum-323-2.svg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/svgs/68e65fab33918fac63dabb8f_logoipsum-232-3.svg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/svgs/68e65fab33918fac63dabb90_logoipsum-234-4.svg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/svgs/68e65fab33918fac63dabb8d_logoipsum-233-5.svg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/svgs/68e65fab33918fac63dabb91_logoipsum-289-6.svg",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/204b9d19-637d-4d75-b25a-31a942909459-craflow-webflow-io/assets/svgs/68e65fab33918fac63dabb8c_logoipsum-352-7.svg",
];

const PartnersMarquee = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <>
      <style>
        {`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-100%); }
          }
          .marquee-content {
            animation: marquee 50s linear infinite;
          }
        `}
      </style>
      <section ref={sectionRef} className="bg-background">
        <div className="container">
          <div className="py-20">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="text-center text-xs uppercase tracking-[2px] text-[#999999]"
            >
              Global Creative Partners:
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-20"
            >
              <div className="group relative w-full overflow-hidden">
                <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
                <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

                <div className="flex w-max group-hover:[&_.marquee-content]:[animation-play-state:paused]">
                  <div className="marquee-content flex flex-shrink-0 items-center justify-around gap-x-24 pr-24">
                    {partnerLogos.map((logo, index) => (
                      <Image
                        key={`logo-a-${index}`}
                        src={logo}
                        alt={`Partner Logo ${index + 1}`}
                        width={140}
                        height={40}
                        className="h-8 w-auto flex-shrink-0 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 md:h-10"
                      />
                    ))}
                  </div>

                  <div
                    aria-hidden="true"
                    className="marquee-content flex flex-shrink-0 items-center justify-around gap-x-24 pr-24"
                  >
                    {partnerLogos.map((logo, index) => (
                      <Image
                        key={`logo-b-${index}`}
                        src={logo}
                        alt={`Partner Logo ${index + 1}`}
                        width={140}
                        height={40}
                        className="h-8 w-auto flex-shrink-0 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 md:h-10"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PartnersMarquee;