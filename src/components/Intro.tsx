import React from "react";
import { motion } from "motion/react";
import me2 from "@/../public/profile/me2.png";

import Image from "next/image";
import MyName from "./intro/MyName";

const Intro = () => {
  return (
    <>
      {/* Keeps the space the role line used to take above the name. */}
      <div className="pt-20 md:pt-60" />
      <MyName />
      <motion.section
        className="py-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        <Image
          className="object-cover rounded-full size-[330px] block mx-auto"
          src={me2}
          width={400}
          height={400}
          alt="Sakil Sazzad Joy"
          priority
        />
      </motion.section>
    </>
  );
};

export default Intro;
