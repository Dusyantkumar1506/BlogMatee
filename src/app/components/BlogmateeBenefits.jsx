"use client";
import React from "react";
import { motion } from "framer-motion";

const Skill = ({ name, x, y }) => {
  return (
    <motion.div
      className="flex items-center justify-center rounded-full font-semibold bg-white py-2 px-5 absolute text-green-900 shadow-md hover:bg-yellow-300 hover:text-green-900 md:text-sm transition-colors duration-300"
      whileHover={{ scale: 1.05 }}
      initial={{ x: 0, y: 0 }}
      whileInView={{ x, y }}
      transition={{ duration: 1.5 }}
    >
      {name}
    </motion.div>
  );
};

const Skills = () => {
  return (
    <div className="pt-16 pb-16 min-h-screen">
      <h2 className=" text-green-900 text-center mb-20 text-3xl md:text-4xl font-extrabold">
        Benefits of{" "}
        <span className="text-yellow-500 underline decoration-yellow-300 underline-offset-4">
          BlogMatee
        </span>{" "}
        in Your Blogging Journey
      </h2>
      <div className="w-full h-[60vh] relative flex items-center justify-center rounded-full bg-circularLight lg:h-[80vh] sm:h-[60vh] max-w-6xl mx-auto">
        <motion.div
          className="flex justify-center items-center rounded-full font-semibold bg-yellow-300 p-6 shadow-lg text-green-900 text-base md:text-lg select-none cursor-default"
          whileHover={{ scale: 1.05 }}
        >
          BlogMatee
        </motion.div>

        {/* Benefits */}
        <Skill name="Website Analysis" x="-20vw" y="2vw" />
        <Skill name="Competitor Research" x="-5vw" y="-10vw" />
        <Skill name="AI Writing Assistant" x="20vw" y="6vw" />
        <Skill name="SEO Optimization" x="0vw" y="12vw" />
        <Skill name="Keyword Suggestions" x="-20vw" y="-15vw" />
        <Skill name="Content Planner" x="15vw" y="-12vw" />
        <Skill name="One-Click Publishing" x="32vw" y="-5vw" />
        <Skill name="Trending Topic Finder" x="0vw" y="-18vw" />
        <Skill name="Readability Scoring" x="25vw" y="15vw" />
        <Skill name="Backlink Insights" x="-25vw" y="15vw" />
      </div>
    </div>
  );
};

export default Skills;
