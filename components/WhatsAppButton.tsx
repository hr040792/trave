"use client";

import { motion } from "framer-motion";
import { FiMessageCircle } from "react-icons/fi";

export default function WhatsAppButton() {
  const phoneNumber = "917667514769"; // Replace with actual WhatsApp number
  const message = "Hello, I would like to book a taxi service.";

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow"
      aria-label="Contact us on WhatsApp"
    >
      <FiMessageCircle className="text-2xl" />
    </motion.a>
  );
}
