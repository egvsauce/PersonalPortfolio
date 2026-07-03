"use client";
import React from 'react'
import SectionHeading from "./section-heading";
import { motion } from 'framer-motion';
import { useSectionInView } from '@/lib/hooks';
import { sendEmail } from '@/actions/sendEmail';
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";
import { FiMail, FiPhone } from "react-icons/fi";
export default function Contact() {
  const { ref } = useSectionInView("Contact");
  

  return (
  <motion.section ref={ref} id="contact" className="mb-20 sm:mb-28 mx-auto "
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    transition={{duration:1}}
    viewport={{once:true}}
  >
        <p className="text-center text-xs uppercase tracking-[0.2em] text-gray-500">
          Get in touch
        </p>
      <SectionHeading>Contact Me</SectionHeading>
      <div className="mx-auto max-w-[42rem] px-6">
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl shadow-black/10">
              <div className="grid md:grid-cols-[0.9fr_1.1fr]">
                <div className="flex flex-col justify-between bg-[#26285A]/90 p-7 text-white sm:p-9">
                  <div>
                    <h3 className="text-3xl font-semibold leading-tight">
                      Looking for new opportunities!
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-white/75">
                      Feel free to send an email or shoot me a text.
                    </p>
                  </div>
                  <div className="mt-8 space-y-3 text-sm">
                  <a
                    href="mailto:ethan@ethan-vasquez.com"
                    className="flex items-center gap-3 text-white/75 transition hover:text-white"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                      <FiMail />
                    </span>
                    ethan@ethan-vasquez.com
                  </a>
                  <a
                    href="tel:+14807177795"
                    className="flex items-center gap-3 text-white/75 transition hover:text-white"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                      <FiPhone />
                    </span>
                    +1 480-717-7795
                  </a>
                  </div>
                </div>
                <form className='flex flex-col bg-white p-7 dark:text-black sm:p-9' action={ async (formData) => {
                const { data,error } = await sendEmail(formData);
                  if (error) {
                    toast.error(error);
                    return;
                  }
                  toast.success("Message sent successfully!");
                }}
                >
                  <label htmlFor="senderEmail" className="text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input type="email" 
                  id="senderEmail"
                  name="senderEmail"
                    required
                  maxLength={500}
                    placeholder="person@email.com" className="mt-2 h-14 rounded-2xl border border-black/10 bg-gray-50 px-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#26285A]/40 focus:bg-white focus:ring-4 focus:ring-[#26285A]/10 w-full" />
                  <label htmlFor="message" className="mt-5 text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <textarea id="message" name="message" required maxLength={5000} placeholder="Type your message here.." className="mt-2 h-44 resize-none rounded-2xl border border-black/10 bg-gray-50 p-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#26285A]/40 focus:bg-white focus:ring-4 focus:ring-[#26285A]/10 w-full"/>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <SubmitBtn />
                  </div>
                </form>
              </div>
            </div>
        </div>
    </motion.section>
  );
}
