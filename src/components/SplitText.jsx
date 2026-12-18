import { Fragment } from 'react'
import { motion } from 'framer-motion'

const wordVariants = {
  hidden: { y: '115%', rotate: 4 },
  visible: {
    y: 0,
    rotate: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

function SplitText({ text, gradient = false }) {
  const words = text.split(' ')

  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      {index > 0 && ' '}
      <span className="split-mask">
        <motion.span
          className={`split-word${gradient ? ' gradient-text' : ''}`}
          variants={wordVariants}
        >
          {word}
        </motion.span>
      </span>
    </Fragment>
  ))
}

export default SplitText
