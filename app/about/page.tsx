"use client";

import { motion } from "framer-motion";
import { FiAward, FiUsers, FiMapPin, FiTarget } from "react-icons/fi";

export default function AboutPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About Servi Travels</h1>
            <p className="text-xl text-gray-300">
              Your trusted travel partner in Patna for over a decade
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
              <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300 dark:prose-invert space-y-4">
                <p>
                  Servi Travels Patna was founded with a vision to provide premium, reliable, and affordable travel services to the people of Patna and beyond. What started as a small fleet of vehicles has grown into one of the most trusted travel service providers in the region.
                </p>
                <p>
                  Over the years, we have built a reputation for excellence through our commitment to customer satisfaction, professional service, and well-maintained vehicles. Our team of experienced drivers ensures that every journey is safe, comfortable, and memorable.
                </p>
                <p>
                  We specialize in airport transfers, outstation trips to popular destinations like Bodh Gaya, Varanasi, and Rajgir, wedding car services, and corporate travel solutions. Our vehicles are also attached with major ride-hailing platforms like Ola and Uber for your convenience.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white dark:bg-slate-950 rounded-xl shadow-lg p-8 border border-transparent dark:border-slate-800"
            >
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <FiTarget className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To provide safe, reliable, and affordable travel services that exceed customer expectations while maintaining the highest standards of professionalism and service quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white dark:bg-slate-950 rounded-xl shadow-lg p-8 border border-transparent dark:border-slate-800"
            >
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <FiAward className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To become the leading travel service provider in Bihar, known for innovation, customer satisfaction, and sustainable business practices.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: FiUsers,
                title: "Customer First",
                description: "Your satisfaction is our top priority. We go the extra mile to ensure a pleasant experience.",
              },
              {
                icon: FiAward,
                title: "Professional Excellence",
                description: "Trained drivers, well-maintained vehicles, and professional service at all times.",
              },
              {
                icon: FiMapPin,
                title: "Reliability",
                description: "Punctual, dependable service you can count on, 24/7 availability for your convenience.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-3xl text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Years of Service */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="text-6xl md:text-7xl font-bold mb-4">10+</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Years of Excellence</h2>
            <p className="text-xl text-white/90">
              Serving thousands of satisfied customers with dedication and professionalism
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
