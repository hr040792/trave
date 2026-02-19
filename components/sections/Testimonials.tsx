"use client";

import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Patna",
    rating: 5,
    comment: "Excellent service! The driver was professional and the car was very clean. Highly recommended for airport transfers.",
  },
  {
    name: "Priya Sharma",
    location: "Patna",
    rating: 5,
    comment: "Used their service for our wedding. The cars were beautifully decorated and drivers were very courteous. Thank you!",
  },
  {
    name: "Amit Singh",
    location: "Patna",
    rating: 5,
    comment: "Regular customer for corporate travel. Always on time and reliable. Best travel service in Patna!",
  },
  {
    name: "Sunita Devi",
    location: "Patna",
    rating: 5,
    comment: "Went to Bodh Gaya with family. Comfortable journey and reasonable pricing. Will definitely use again.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/20 transition-all"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="text-yellow-400 fill-yellow-400 text-xl" />
                ))}
              </div>
              <p className="text-gray-200 mb-6 text-lg italic">"{testimonial.comment}"</p>
              <div>
                <div className="font-semibold text-lg">{testimonial.name}</div>
                <div className="text-gray-400">{testimonial.location}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
