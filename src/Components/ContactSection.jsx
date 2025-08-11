import React from "react";
import { Image5 } from "../assets/assets";
import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <motion.div
      className="flex flex-col-reverse md:flex-row py-10 rounded-2xl overflow-hidden max-w-5xl mx-auto sm:px-4"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="flex-1 bg-[#F2F2F2] rounded-b-2xl md:rounded-l-xl md:rounded-br-none p-6 sm:p-8"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-xl sm:text-2xl font-semibold">We’d love to help</h2>
        <p className="mt-2 text-gray-600 text-sm sm:text-base">
          Streamline your farm operations with smart automation for faster,
          easier, and more efficient growth.
        </p>

        <form className="mt-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="First Name"
              className="flex-1 px-4 py-2 border border-[#9C9C9C] rounded-full outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="flex-1 px-4 py-2 border border-[#9C9C9C] rounded-full outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base"
            />
          </div>
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border border-[#9C9C9C] rounded-full outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base"
          />
          <textarea
            placeholder="Message"
            rows="4"
            className="w-full px-4 py-2 border border-[#9C9C9C] rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base"
          ></textarea>
          <button
            type="submit"
            className="w-full py-2 rounded-full bg-black text-white font-medium hover:bg-gray-800 text-sm sm:text-base"
          >
            Send
          </button>
        </form>
      </motion.div>

      <motion.div
        className="flex-1 px-2 sm:px-0 bg-[#F2F2F2] h-64 sm:h-auto"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <img
          src={Image5}
          alt="Waterfall scenery"
          className="w-full h-full object-cover rounded-t-2xl md:rounded-l-none md:rounded-r-xl"
        />
      </motion.div>
    </motion.div>
  );
};

export default ContactSection;
