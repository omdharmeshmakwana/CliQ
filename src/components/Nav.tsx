import { motion } from 'framer-motion'

export default function Nav() {
  return (
    <motion.nav
      className="nav"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
    >
      <div className="nav-left">
        <div className="nav-logo">C</div>
        <span>CliQ</span>
      </div>

      <div className="nav-right">
        <button className="nav-menu" aria-label="Open menu">
          <span className="bars">
            <span />
            <span />
          </span>
          Menu
        </button>
      </div>
    </motion.nav>
  )
}
