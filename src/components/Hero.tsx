import { motion } from 'framer-motion'
import WaitlistForm from './WaitlistForm'

const fade = {
  hidden: { y: 20, opacity: 0 },
  show: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 + i * 0.12 },
  }),
}

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="eyebrow"
        variants={fade}
        custom={0}
        initial="hidden"
        animate="show"
      >
        <span className="live" />
        Launching Soon · 2026
      </motion.div>

      <motion.h1
        className="hero-title"
        variants={fade}
        custom={1}
        initial="hidden"
        animate="show"
      >
        CliQ<span className="reg">®</span>
      </motion.h1>

      <motion.p
        className="hero-tag"
        variants={fade}
        custom={2}
        initial="hidden"
        animate="show"
      >
        A Premium AI Production Studio
        <span className="accent">moments</span>
      </motion.p>

      <motion.div variants={fade} custom={3} initial="hidden" animate="show">
        <WaitlistForm />
      </motion.div>
    </section>
  )
}
