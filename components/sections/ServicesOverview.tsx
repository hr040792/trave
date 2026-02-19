"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiNavigation, FiMap, FiHeart, FiBriefcase, FiTruck } from "react-icons/fi";

const services = [
  {
    icon: FiNavigation,
    title: "Airport Transfer",
    description: "Reliable airport pickup and drop services available 24/7",
    href: "/services#airport",
  },
  {
    icon: FiMap,
    title: "Outstation Travel",
    description: "Comfortable trips to Bodh Gaya, Varanasi, Rajgir, and more",
    href: "/services#outstation",
  },
  {
    icon: FiHeart,
    title: "Wedding Cars",
    description: "Premium vehicles for your special day with professional drivers",
    href: "/services#wedding",
  },
  {
    icon: FiBriefcase,
    title: "Corporate Travel",
    description: "Business travel solutions for companies and professionals",
    href: "/services#corporate",
  },
  {
    icon: FiTruck,
    title: "Ola/Uber Attached",
    description: "Vehicles attached with Ola and Uber for your convenience",
    href: "/services#ola-uber",
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Comprehensive travel solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-8 border border-gray-100 dark:border-slate-800 hover:shadow-xl transition-all group"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <service.icon className="text-3xl text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">{service.description}</p>
              <Link
                href={service.href}
                className="text-primary font-semibold hover:text-primary-dark transition-colors inline-flex items-center"
              >
                Learn More
                <span className="ml-2">→</span>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
