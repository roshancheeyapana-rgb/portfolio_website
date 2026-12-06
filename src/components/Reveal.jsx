import { motion } from 'framer-motion'

// Small viewport-triggered fade/slide. MotionConfig (App) disables transforms
// for users who prefer reduced motion.
export default function Reveal({ children, delay = 0, as = 'div', className, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
