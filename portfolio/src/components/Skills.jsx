import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import * as FaIcons from 'react-icons/fa';
import * as SiIcons from 'react-icons/si';

function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", icon: "FaHtml5", color: "text-orange-500", level: 90 },
        { name: "CSS3", icon: "FaCss3Alt", color: "text-blue-500", level: 85 },
        { name: "JavaScript", icon: "FaJs", color: "text-yellow-500", level: 90 },
        { name: "C++", icon: "SiCplusplus", color: "text-blue-600", level: 90 },
        { name: "Java", icon: "SiJava", color: "text-red-500", level: 90 },
        { name: "React", icon: "FaReact", color: "text-cyan-500", level: 85 },
        { name: "Tailwind", icon: "SiTailwindcss", color: "text-teal-500", level: 85 },
      ],
    },
    {
      title: "Backend & Tools",
      skills: [
        { name: "Node.js", icon: "FaNodeJs", color: "text-green-500", level: 80 },
        { name: "Python", icon: "FaPython", color: "text-yellow-600", level: 85 },
        { name: "Git", icon: "FaGitAlt", color: "text-orange-600", level: 90 },
        { name: "MongoDB", icon: "SiMongodb", color: "text-green-600", level: 75 },
      ],
    },
  ];

  const getIcon = (iconName) => {
    if (iconName.startsWith('Fa')) {
      return FaIcons[iconName];
    } else {
      return SiIcons[iconName];
    }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Technical Skills
          </span>
        </h2>

        <div className="space-y-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            >
              <h3 className="text-2xl font-semibold mb-8 text-center text-gray-300">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {category.skills.map((skill, index) => {
                  const IconComponent = getIcon(skill.icon);
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ y: -5, scale: 1.05 }}
                      className="group relative bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all duration-300"
                    >
                      <div className="flex flex-col items-center text-center">
                        {IconComponent && <IconComponent className={`text-5xl mb-3 ${skill.color} group-hover:scale-110 transition-transform duration-300`} />}
                        <h4 className="font-semibold text-gray-200 mb-2">{skill.name}</h4>
                        <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${skill.level}%` } : {}}
                            transition={{ duration: 1, delay: index * 0.1 }}
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Skills;