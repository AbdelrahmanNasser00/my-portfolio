import { useEffect, useRef } from "react";
import SplitType from "split-type";
import gsap from "gsap";

const Summary = () => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const splitText = new SplitType(textRef.current, { types: "chars" });

      gsap.fromTo(
        splitText.chars,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.002,
          stagger: 0.005,
          delay: 1.5,
          ease: "power3.inOut",
        }
      );
    }
  }, []);

  return (
    <div ref={textRef}>
      <p className="mb-4 text-textColor text-xl">
        Frontend Developer with strong experience in building scalable and
        maintainable web applications using{" "}
        <span className="font-bold">React, Next.js, and Vue.js</span>.
      </p>

      <p className="mb-4 text-textColor text-xl">
        Skilled in modern state management with{" "}
        <span className="font-bold">Redux, RTK Query, and Pinia</span>, and
        implementing real-time features using{" "}
        <span className="font-bold">WebSockets</span>. Focused on creating
        responsive, performance-oriented user interfaces.
      </p>

      <p className="mb-4 text-textColor text-xl">
        Knowledgeable in backend technologies including{" "}
        <span className="font-bold">Node.js and Express.js</span>, enabling
        effective collaboration on full-stack systems. Passionate about clean
        architecture, reusable components, and delivering production-ready
        applications in Agile environments.
      </p>
    </div>
  );
};

export default Summary;
