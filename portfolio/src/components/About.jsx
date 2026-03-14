import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaCode, FaLaptopCode, FaRocket } from 'react-icons/fa';

function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto"
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl sm:text-5xl font-bold text-center mb-12"
        >
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              I am a passionate Computer Science student with a keen interest in building
              modern web applications and solving real-world problems through elegant
              software solutions. My journey in tech is driven by curiosity and the
              desire to create meaningful digital experiences.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Currently pursuing my degree in Computer Science, I'm constantly exploring
              new technologies and best practices in software development. I believe in
              writing clean, maintainable code and creating user-centric applications.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <FaCode className="text-3xl text-blue-500 mb-2" />
                <h3 className="font-semibold">Clean Code</h3>
                <p className="text-sm text-gray-400">Writing maintainable solutions</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <FaLaptopCode className="text-3xl text-purple-500 mb-2" />
                <h3 className="font-semibold">Modern Stack</h3>
                <p className="text-sm text-gray-400">Latest technologies</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <FaRocket className="text-3xl text-pink-500 mb-2" />
                <h3 className="font-semibold">Fast Learning</h3>
                <p className="text-sm text-gray-400">Quick adaptability</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="relative z-10 bg-gradient-to-r from-blue-500 to-purple-600 p-1 rounded-2xl">
              <img
                src="/images/profile/profile.jpg"  // ✅ Place your about section image here
                alt="About me - Liknaw working on computer"
                className="rounded-2xl w-full h-150"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/500x400"; // Fallback
                }}
              />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500 rounded-full filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;