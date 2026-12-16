import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TransitionOverlayProps {
  active: boolean;
  label: string;
}

export const TransitionOverlay: React.FC<TransitionOverlayProps> = ({ active, label }) => {
  return (
    <AnimatePresence>
      {active && (
        <div className="p3-trans-root" aria-hidden="true">
          <motion.div
            className="p3-trans-blade b1"
            initial={{ scaleX: 0, transformOrigin: 'left' }}
            animate={{ scaleX: [0, 1, 1, 0], transformOrigin: ['left', 'left', 'right', 'right'] }}
            transition={{ duration: 0.54, times: [0, 0.44, 0.56, 1], ease: [0.77, 0, 0.175, 1] }}
          />
          <motion.div
            className="p3-trans-blade b2"
            initial={{ scaleX: 0, transformOrigin: 'left' }}
            animate={{ scaleX: [0, 1, 1, 0], transformOrigin: ['left', 'left', 'right', 'right'] }}
            transition={{ duration: 0.54, delay: 0.04, times: [0, 0.44, 0.56, 1], ease: [0.77, 0, 0.175, 1] }}
          />
          <motion.div
            className="p3-trans-blade b3"
            initial={{ scaleX: 0, transformOrigin: 'left' }}
            animate={{ scaleX: [0, 1, 1, 0], transformOrigin: ['left', 'left', 'right', 'right'] }}
            transition={{ duration: 0.54, delay: 0.08, times: [0, 0.44, 0.56, 1], ease: [0.77, 0, 0.175, 1] }}
          />
          <motion.div
            className="p3-trans-text"
            initial={{ opacity: 0, x: -60, skewX: -12, scale: 0.9 }}
            animate={{ opacity: [0, 1, 1, 0], x: [-60, 0, 12, 70], scale: [0.9, 1.04, 1, 1.1] }}
            transition={{ duration: 0.52, delay: 0.06, times: [0, 0.34, 0.66, 1] }}
          >
            {label}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
