import { Element } from "react-scroll";
import SectionComeIntoViewWithAnimation from "./common/SectionComeIntoViewWithAnimation";
import FallingText from "./common/FallingText";

const roles = [
  "Full-Stack Software Engineer",
  "Backend Engineer",
  "Frontend Engineer",
  "AI Engineer",
  "RAG Systems Builder",
  "Team Lead",
  "Shopify App Developer",
  "React Native Developer",
  "ML Enthusiast",
];

// FallingText splits on spaces, so non-breaking spaces keep each role together as one falling piece.
const rolesText = roles.map((role) => role.replace(/ /g, " ")).join(" ");

// Module constant so FallingText doesn't reset its words on every render.
const highlightedRoles = ["Full-Stack Software", "AI Engineer"];

const WhoAmI = () => {
  return (
    <SectionComeIntoViewWithAnimation>
      <Element name="Who Am I">
        <section className="w-full min-h-fit py-20 md:py-28">
          <div className="relative h-[380px] md:h-[320px] rounded-xl border border-sky-100 overflow-hidden">
            {/* Section title sits behind the roles; FallingText stacks above it and gets the pointer events. */}
            <h2 className="absolute inset-0 flex justify-center items-center pointer-events-none select-none text-6xl md:text-9xl font-bold bg-gradient-to-r from-sky-700/25 to-app-blue-main/25 bg-clip-text text-transparent">
              Who am I?
            </h2>
            <FallingText
              text={rolesText}
              highlightWords={highlightedRoles}
              highlightClass="!text-white !bg-sky-600 !border-sky-600"
              wordClassName="px-4 py-1 my-2 rounded-full border border-sky-200 bg-white text-sky-900"
              wordSpacing="0.35rem"
              trigger="hover"
              gravity={0.56}
              mouseConstraintStiffness={0.9}
              fontSize="clamp(1rem, 2.2vw, 1.5rem)"
            />
          </div>
        </section>
      </Element>
    </SectionComeIntoViewWithAnimation>
  );
};

export default WhoAmI;
