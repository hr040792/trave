"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FiUsers, FiWind, FiMusic, FiDroplet, FiShield } from "react-icons/fi";

const vehicles = [
  {
    name: "Maruti Dzire",
    type: "Sedan",
    seats: 4,
    description: "The Maruti Dzire is a comfortable and fuel-efficient sedan perfect for city rides, airport transfers, and short trips. With its spacious interior and smooth ride, it's ideal for individuals, couples, and small families.",
    features: [
      { icon: FiUsers, text: "4 Seater" },
      { icon: FiWind, text: "AC" },
      { icon: FiMusic, text: "Music System" },
      { icon: FiDroplet, text: "Fuel Efficient" },
      { icon: FiShield, text: "Safe & Reliable" },
    ],
    pricing: "Starting from ₹10/km",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
    ],
  },
  {
    name: "Maruti Ertiga",
    type: "MPV",
    seats: 7,
    description: "The Maruti Ertiga is a spacious 7-seater MPV that's perfect for larger groups, families, and outstation trips. With ample legroom and comfortable seating, it ensures a pleasant journey for everyone.",
    features: [
      { icon: FiUsers, text: "7 Seater" },
      { icon: FiWind, text: "AC" },
      { icon: FiMusic, text: "Music System" },
      { icon: FiDroplet, text: "Fuel Efficient" },
      { icon: FiShield, text: "Safe & Reliable" },
    ],
    pricing: "Starting from ₹12/km",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?w=800&h=600&fit=crop",
    ],
  },
];

export default function FleetPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Fleet</h1>
            <p className="text-xl text-gray-300">
              Well-maintained vehicles for every occasion
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fleet Details */}
      <section className="py-20 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {vehicles.map((vehicle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="max-w-6xl mx-auto"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Image Gallery */}
                  <div>
                    <div className="relative h-80 md:h-96 rounded-xl overflow-hidden mb-4">
                      <Image
                        src={vehicle.image}
                        alt={vehicle.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {vehicle.gallery.map((img, idx) => (
                        <div key={idx} className="relative h-24 rounded-lg overflow-hidden">
                          <Image
                            src={img}
                            alt={`${vehicle.name} ${idx + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Details */}
                  <div>
                    <div className="mb-4">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                        {vehicle.type}
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                      {vehicle.name}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">{vehicle.description}</p>

                    {/* Features */}
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Features</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {vehicle.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-3">
                            <feature.icon className="text-primary text-xl" />
                            <span className="text-gray-700 dark:text-gray-200">{feature.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="bg-gray-50 dark:bg-slate-900 rounded-lg p-6 mb-6 border border-transparent dark:border-slate-800">
                      <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Pricing</div>
                      <div className="text-2xl font-bold text-primary">{vehicle.pricing}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                        *Pricing may vary based on distance and service type
                      </div>
                    </div>

                    <Link
                      href="/booking"
                      className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
                    >
                      Book This Vehicle
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              All Vehicles Are Well-Maintained
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Regular servicing, clean interiors, and professional drivers ensure a comfortable journey every time.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-colors"
            >
              Contact Us for More Info
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
