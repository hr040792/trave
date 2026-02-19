"use client";

import { motion } from "framer-motion";
import { FiShield, FiClock, FiUsers, FiAward, FiCheckCircle } from "react-icons/fi";

const features = [
  {
    icon: FiShield,
    title: "Safe & Secure",
    description: "Well-maintained vehicles with professional drivers",
  },
  {
    icon: FiClock,
    title: "24/7 Availability",
    description: "Round-the-clock service for your convenience",
  },
  {
    icon: FiUsers,
    title: "Experienced Drivers",
    description: "Professional drivers with years of experience",
  },
  {
    icon: FiAward,
    title: "Premium Service",
    description: "Top-notch service quality guaranteed",
  },
  {
    icon: FiCheckCircle,
    title: "Ola & Uber Attached",
    description: "Vehicles available on major ride-hailing platforms",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose Servi Travels?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Experience the difference with our premium travel services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-md p-8 text-center hover:shadow-lg transition-all border border-transparent dark:border-slate-800"
            >
              <div className="bg-primary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <feature.icon className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: "10+", label: "Years of Experience" },
            { number: "5000+", label: "Happy Customers" },
            { number: "50+", label: "Fleet Vehicles" },
            { number: "24/7", label: "Service Available" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
