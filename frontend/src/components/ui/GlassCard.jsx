import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hover = true, glow = null, onClick, style }) => (
  <motion.div
    className={`glass rounded-2xl ${glow ? `glow-${glow}` : ''} ${className}`}
    whileHover={hover ? { y: -3, scale: 1.005 } : {}}
    transition={{ duration: 0.25, ease: 'easeOut' }}
    onClick={onClick}
    style={style}
  >
    {children}
  </motion.div>
);

export default GlassCard;
