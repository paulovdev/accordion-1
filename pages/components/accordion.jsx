import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaDyalog, FaCircleNotch, FaApplePay } from "react-icons/fa";
import { SiNike } from "react-icons/si";

const accordionData = [
  {
    icon: <FaCircleNotch />,
    title: "Void®",
    descriptions: [
      "Silence structured as infinite contrast.",
      "Every curve dissolves into darkness.",
      "Matter suspended in optical motion.",
    ],
    img: "/f-4.gif",
  },
  {
    icon: <FaDyalog />,
    title: "— STR",
    descriptions: [
      "Synthetic precision shaped through reflected light.",
      "A fracture between order and distortion.",
      "Minimal geometry defined by absence.",
    ],
    img: "/f-1.jpg",
  },
  {
    icon: <SiNike />,
    title: "SS/18 & NIKE RUNNING",
    descriptions: [
      "A membrane that breathes with the system.",
      "Translucent, reactive, almost alive.",
      "Built between pressure and reflection.",
    ],
    img: "/f-2.jpg",
  },
  {
    icon: <FaApplePay />,
    title: "Apple Pay",
    descriptions: [
      "Temporal distortion inside mirrored symmetry.",
      "Energy oscillates in controlled disarray.",
      "Light becomes structural resonance.",
    ],
    img: "/f-3.jpg",
  },
];

const accordionAnim = {
  initial: { opacity: 0, height: 0 },
  animate: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] },
  },
};

const textSlideAnim = {
  initial: { y: "100%" },
  animate: (i) => ({
    y: "0%",
    transition: {
      duration: 0.4,
      ease: [0.33, 1, 0.68, 1],
      delay: 0.22 + 0.04 * i,
    },
  }),
};

const imageFade = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] },
  },
  exit: { opacity: 0, transition: { duration: 0.4, ease: [0.33, 1, 0.68, 1] } },
};

const Accordion = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const toggleAccordion = (index) =>
    setActiveIndex(activeIndex === index ? null : index);

  return (
    <section className="p-5 mx-auto max-w-[1200px] w-full h-screen flex items-center justify-center">
      <div className="w-full flex flex-col">
        <div className="mb-10 h-fit overflow-hidden">
          <motion.h1
            className="text-p text-[3rem] font-light leading-[1.08] tracking-[-0.03em]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          >
            Layaut Accordion.
          </motion.h1>
        </div>

        <div className="relative w-full flex items-start justify-between gap-8 max-lg:flex-col">
          <div className="flex-2 size-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.figure
                key={activeIndex ?? "default"}
                variants={imageFade}
                initial="initial"
                animate="animate"
                exit="exit"
                className="size-full overflow-hidden rounded-[.75rem]"
              >
                <Image
                  src={
                    activeIndex !== null
                      ? accordionData[activeIndex].img
                      : "/faq-1.jpg"
                  }
                  width={2000}
                  height={2000}
                  className="w-full h-[50vh] object-cover rounded-[.75rem] max-lg:h-[30vh]"
                  alt={accordionData[activeIndex]?.title}
                />
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="flex-2 pr-10 w-full h-full flex flex-col gap-2 justify-between max-lg:p-0">
            {accordionData.map((item, i) => (
              <motion.button
                key={i}
                onClick={() => toggleAccordion(i)}
                className={`p-5 rounded-[.75em] flex flex-col items-start overflow-hidden group transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]
                ${activeIndex === i ? "bg-t" : "hover:bg-t"}`}
              >
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-p text-[1.8em]">{item.icon}</span>
                  <p
                    className={`text-p text-[1.5em] font-medium tracking-[-0.04em]`}
                  >
                    {item.title}
                  </p>
                </div>

                <AnimatePresence>
                  {activeIndex === i && (
                    <motion.div
                      key={`content-${i}`}
                      className="overflow-hidden"
                      variants={accordionAnim}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      {item.descriptions.map((desc, idx) => (
                        <div key={idx} className="overflow-hidden h-fit">
                          <motion.p
                            custom={idx}
                            variants={textSlideAnim}
                            initial="initial"
                            animate="animate"
                            className="text-p/75 text-[1em] font-medium tracking-[-0.03em] text-start"
                          >
                            {desc}
                          </motion.p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accordion;
