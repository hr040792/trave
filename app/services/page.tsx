"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiNavigation, FiMap, FiHeart, FiBriefcase, FiTruck, FiCheckCircle } from "react-icons/fi";

const services = [
  {
    id: "airport",
    icon: FiNavigation,
    title: "Airport Transfer",
    description: "Reliable airport pickup and drop services available 24/7",
    features: [
      "24/7 availability",
      "Flight tracking",
      "Professional drivers",
      "Comfortable vehicles",
      "Fixed pricing",
    ],
  },
  {
    id: "outstation",
    icon: FiMap,
    title: "Outstation Travel",
    description: "Comfortable trips to popular destinations",
    features: [
      "Bodh Gaya trips",
      "Varanasi tours",
      "Rajgir visits",
      "Multi-day packages",
      "Flexible itineraries",
    ],
  },
  {
    id: "wedding",
    icon: FiHeart,
    title: "Wedding Cars",
    description: "Premium vehicles for your special day",
    features: [
      "Decorated vehicles",
      "Professional drivers",
      "Multiple car options",
      "On-time service",
      "Custom packages",
    ],
  },
  {
    id: "corporate",
    icon: FiBriefcase,
    title: "Corporate Travel",
    description: "Business travel solutions for companies",
    features: [
      "Corporate packages",
      "Regular clients",
      "Invoice support",
      "Professional service",
      "Flexible scheduling",
    ],
  },
  {
    id: "ola-uber",
    icon: FiTruck,
    title: "Ola/Uber Attached Vehicles",
    description: "Vehicles available on major platforms",
    features: [
      "Book via app",
      "Instant booking",
      "Cashless payment",
      "Rating system",
      "Wide availability",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-300">
              Comprehensive travel solutions for all your needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="max-w-5xl mx-auto"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="bg-primary/10 w-20 h-20 rounded-lg flex items-center justify-center mb-6">
                      <service.icon className="text-4xl text-primary" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                      {service.title}
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">{service.description}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-3">
                          <FiCheckCircle className="text-primary text-xl flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-200">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <Link
                        href="/booking"
                        className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                  <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-900 dark:to-slate-800 rounded-xl h-64 md:h-80 flex items-center justify-center border border-transparent dark:border-slate-700">
                      <service.icon className="text-8xl text-gray-400 dark:text-gray-500" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need a Custom Solution?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Contact us to discuss your specific travel requirements
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white dark:bg-slate-950 text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 dark:hover:bg-slate-900 transition-colors"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
