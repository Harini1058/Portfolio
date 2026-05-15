/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, useSpring } from "motion/react";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  
  const mouseX = useSpring(0, {
    stiffness: 150,
    damping: 15,
    mass: 0.1
  });
  
  const mouseY = useSpring(0, {
    stiffness: 150,
    damping: 15,
    mass: 0.1
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16);
      mouseY.set(e.clientY - 16);
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, isVisible]);

  return (
    <motion.div
      className="custom-cursor hidden md:block"
      style={{
        x: mouseX,
        y: mouseY,
        opacity: isVisible ? 1 : 0
      }}
    />
  );
}
