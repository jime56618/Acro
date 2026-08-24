import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ScrollReveal = ({ 
  children, 
  baseOpacity = 0,
  duration = 1 
}) => {
  const ref = useRef(null);
  // Detecta cuando el elemento entra en el 30% de la pantalla
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ 
        opacity: baseOpacity,
        y: 20 // Empieza 20px más abajo para un efecto de subida suave
      }}
      animate={isInView ? { 
        opacity: 1,
        y: 0 
      } : { 
        opacity: baseOpacity,
        y: 20 
      }}
      transition={{ 
        duration: duration, 
        ease: "easeOut" 
      }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;