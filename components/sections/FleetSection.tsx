"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const vehicles = [
  {
    name: "Maruti Dzire",
    description: "Comfortable sedan perfect for city rides and short trips",
    features: ["AC", "Music System", "Spacious", "Fuel Efficient"],
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
  },
  {
    name: "Maruti Ertiga",
    description: "Spacious 7-seater ideal for families and groups",
    features: ["7 Seater", "AC", "Comfortable", "Perfect for Groups"],
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
  },
];

export default function FleetSection() {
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
            Our Fleet
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Well-maintained vehicles for every occasion
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all border border-transparent dark:border-slate-800"
            >
              <div className="relative h-64 md:h-80">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{vehicle.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{vehicle.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {vehicle.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <Link
                  href="/fleet"
                  className="text-primary font-semibold hover:text-primary-dark transition-colors inline-flex items-center"
                >
                  View Details
                  <span className="ml-2">→</span>
                </Link>
              </div>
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
            href="/fleet"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            View Full Fleet
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
