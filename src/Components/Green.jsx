import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { GreenHero, Image2, Image3, Image4 } from "../assets/assets";
import { HiOutlineArrowRight } from "react-icons/hi";
import { motion } from "framer-motion";

const Green = () => {
  const cards = [
    {
      img: Image2,
      title: "Farming Precision",
      desc: "Optimize your fields, reduce waste, and boost yields with smart, precise farming solutions.",
    },
    {
      img: Image3,
      title: "Crop Surveillance",
      desc: "Monitor crop health in real-time with smart tools that detect issues early and protect your yield.",
    },
    {
      img: Image4,
      title: "Automated Farming",
      desc: "Streamline your farm operations with smart automation for faster, easier, and more efficient growth.",
    },
  ];
  return (
    <div>
      <motion.div
        className="relative w-full h-[300px] sm:h-[500px] overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <img
          src={GreenHero}
          alt="Hero background"
          className="w-full h-full object-cover"
        />

        <div className="absolute top-6 left-6 sm:top-10 sm:left-10 text-white">
          <p className="text-lg sm:text-4xl font-medium leading-snug">
            Transform Your Farm.
            <br /> Empower Your Future.
          </p>
        </div>

        <button className="absolute w-12 h-12 sm:w-15 sm:h-15 flex justify-center items-center bottom-4 right-4 sm:bottom-6 sm:right-6 bg-[#3F7D58] p-3 rounded-full text-white hover:bg-green-700 transition">
          <HiOutlineArrowUpRight size={20} className="sm:size-[25px]" />
        </button>
      </motion.div>

      <div className="max-w-7xl mx-auto px-5 sm:px-10 py-12 grid grid-cols-1 gap-10 sm:pb-50">
        <motion.div
          className="flex flex-col sm:flex-row gap-4 sm:gap-0 py-10"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-4xl flex-4 font-semibold mb-4 sm:mb-0">
            The Green Growth Hub: <br /> Innovation & Earthwise
          </h2>
          <p className="text-gray-600 flex-5 leading-relaxed text-sm sm:text-base">
            Insights, tips, and stories from the world of sustainable farming
            and innovative agriculture — offering expert advice, real-world
            success stories, and the latest trends to help farmers embrace
            smarter, eco-friendly practices. From cutting-edge technology to
            time-tested solutions, we’re here to inspire and guide you on the
            journey toward a more sustainable, productive future.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-5">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              className={`flex flex-col gap-2 ${
                idx === 1
                  ? "h-98 w-full sm:h-[250px] sm:w-[800px]"
                  : "h-98 w-full sm:h-98 sm:w-[520px]"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full sm:h-full h-60 object-cover hover:scale-105 transition ease-in-out duration-300 rounded-xl"
              />
              <h3 className="sm:mt-3 font-semibold text-lg">{card.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-1">
                {card.desc}
              </p>
              <a
                href="#"
                className="flex items-center gap-1 text-green-600 mt-2 text-sm font-medium hover:underline"
              >
                Read more <HiOutlineArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Green;
