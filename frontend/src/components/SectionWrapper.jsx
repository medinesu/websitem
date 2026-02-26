import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const variants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
    },
};

export default function SectionWrapper({ children, id, className = '' }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <motion.section
            ref={ref}
            id={id}
            className={`section ${className}`}
            variants={variants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
        >
            <div className="container">{children}</div>
        </motion.section>
    );
}
