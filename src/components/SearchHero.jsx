import { motion as Motion } from 'motion/react'
import SearchBar from './SearchBar.jsx'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
}

export default function SearchHero({ query, onQueryChange }) {
  return (
    <section className="search-surface overflow-hidden rounded-2xl border border-slate-200 px-5 py-6 shadow-soft sm:px-8 sm:py-7 lg:px-10 lg:py-8">
      <Motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-3xl"
      >
        <Motion.h1
          variants={itemVariants}
          className="text-3xl font-bold tracking-tight text-slate-900 sm:text-center lg:text-4xl"
        >
          Find the right company
          <span className="text-brand-600">.</span>
        </Motion.h1>

        <Motion.p
          variants={itemVariants}
          className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-center sm:text-base"
        >
          Search company names, former names or CINs across
          600 sample Indian companies.
        </Motion.p>

        <Motion.div
          variants={itemVariants}
          className="mt-5 sm:mt-6"
        >
          <SearchBar
            value={query}
            onChange={onQueryChange}
          />
        </Motion.div>
      </Motion.div>
    </section>
  )
}