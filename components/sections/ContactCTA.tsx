"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiPhone, FiMessageCircle } from "react-icons/fi";

export default function ContactCTA() {
  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Book Your Journey?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Contact us now for the best travel experience in Patna
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="bg-white dark:bg-slate-950 text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 dark:hover:bg-slate-900 transition-colors inline-flex items-center justify-center"
            >
              Book Now
            </Link>
            <a
              href="tel:+917667514769"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/30 transition-all inline-flex items-center justify-center space-x-2"
            >
              <FiPhone />
              <span>Call Us</span>
            </a>
            <a
              href="https://wa.me/917667514769"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/30 transition-all inline-flex items-center justify-center space-x-2"
            >
              <FiMessageCircle />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
