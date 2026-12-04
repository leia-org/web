import React from 'react'
import Link from '@docusaurus/Link'
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl'
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import universities from '../data/universities.json'
import leias from '../data/leias.json'

// Short looping clips cut from the docs demo videos; the files live in static/landing-clips.
type Clip = { src: string; poster: string; label: string }

const Hero: React.FC = () => {
  const { withBaseUrl } = useBaseUrlUtils()
  const reduceMotion = useReducedMotion()
  const clip = (name: string, label: string): Clip => ({
    src: withBaseUrl(`/landing-clips/${name}.mp4`),
    poster: withBaseUrl(`/landing-clips/${name}-poster.webp`),
    label,
  })
  const universityItems = universities as Array<{ name: string; icon: string }>
  const leiasItems = leias as Array<{ name: string; description: string; image: string; link: string }>
  const featureTemplates: Array<{ id: number; title: string; description: string; clips: Clip[] }> = [
    {
      id: 1,
      title: 'Design your LEIA',
      description: 'Describe your activity to the AI assistant and it writes the character, its behaviour and the exercise for you, or start from an existing LEIA with Design from this. Then test your LEIA and add it to an activity.',
      clips: [
        clip('design-assistant', 'The AI assistant writing a new LEIA'),
        clip('design-from-this', 'A new LEIA started from an existing one with Design from this'),
      ],
    },
    {
      id: 2,
      title: 'Configure your Activity',
      description: 'Replicate the activity in the Workbench for your class: choose the model of each LEIA, ask for a solution and grade it automatically, set a time limit and share the code with your students.',
      clips: [clip('configure-replication', 'A replication being created and configured in the Workbench')],
    },
    {
      id: 3,
      title: 'Interaction with the LEIA',
      description: 'Students join with a code, talk to the LEIA in natural language and submit their answers, which are graded automatically with feedback.',
      clips: [clip('student-session', 'A student talking to the LEIA, submitting a diagram and reading the evaluation')],
    },
  ]
  const [activeClipByTemplate, setActiveClipByTemplate] = React.useState<Record<number, number>>(
    () => Object.fromEntries(featureTemplates.map((template) => [template.id, 0])),
  )
  const [activeLeiaIndex, setActiveLeiaIndex] = React.useState(0)

  const goToClip = (templateId: number, total: number, direction: 'next' | 'prev') => {
    if (total <= 1) return
    setActiveClipByTemplate((previous) => {
      const current = previous[templateId] ?? 0
      const nextIndex = direction === 'next'
        ? (current + 1) % total
        : (current - 1 + total) % total

      return {
        ...previous,
        [templateId]: nextIndex,
      }
    })
  }

  const goToLeia = (direction: 'next' | 'prev') => {
    if (leiasItems.length <= 1) return
    setActiveLeiaIndex((current) => {
      const nextIndex = direction === 'next'
        ? (current + 1) % leiasItems.length
        : (current - 1 + leiasItems.length) % leiasItems.length
      return nextIndex
    })
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-secondary-950 transition-colors duration-300">

      {/* Animated gradient blobs for background aesthetics */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-brand-300/30 dark:bg-brand-900/30 mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40rem] h-[40rem] rounded-full bg-primary-300/30 dark:bg-primary-900/30 mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[40rem] h-[40rem] rounded-full bg-pink-300/30 dark:bg-fuchsia-900/30 mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container-max relative z-10 w-full pt-20 pb-16">
        <div className="max-w-6xl mx-auto text-center flex flex-col items-center justify-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 text-sm font-medium text-brand-700 dark:text-brand-300"
          >
            <Sparkles size={16} className="text-brand-500" />
            <span>Discover the next generation of learning</span>
          </motion.div>

          <div className="space-y-8 w-full">
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                className="text-6xl md:text-8xl font-bold leading-[1.05] tracking-tight text-secondary-900 dark:text-white"
              >
                Learn <span className="gradient-text">with</span> AI
                <span className="block mt-2 text-secondary-500 dark:text-secondary-400 font-semibold md:text-7xl">not from AI.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                className="max-w-2xl mx-auto text-xl md:text-2xl text-secondary-600 dark:text-secondary-300 font-light"
              >
                Boost the learning process with deeply immersive and personalized experiences.
              </motion.p>
            </div>

            
            {/* Leia's Carrusel */}
            <div className="mt-12 space-y-6 max-w-5xl mx-auto">
              {leiasItems.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
                  className="p-5 md:p-6 rounded-2xl bg-white/70 dark:bg-secondary-900/70 border border-secondary-200/60 dark:border-secondary-700/50 shadow-sm"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">
                    {/* Carrusel de imágenes */}
                    <div className="relative w-full rounded-xl overflow-hidden shadow-md group">
                      <div className="relative h-64 md:h-80 ">
                        <AnimatePresence mode="sync" initial={false}>
                          <motion.img
                            key={`leia-${activeLeiaIndex}`}
                            src={withBaseUrl(leiasItems[activeLeiaIndex].image)}
                            alt={leiasItems[activeLeiaIndex].name}
                            className="absolute inset-0 w-full h-full object-cover"
                            loading="lazy"
                            initial={{ opacity: 0, scale: 1.01 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.99 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                          />
                        </AnimatePresence>
                      </div>

                      {leiasItems.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() => goToLeia('prev')}
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-0 bg-transparent border-0 shadow-none text-white transition-transform hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none"
                            aria-label="Previous LEIA"
                          >
                            <ChevronLeft size={32} strokeWidth={2.5} />
                          </button>

                          <button
                            type="button"
                            onClick={() => goToLeia('next')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-0 bg-transparent border-0 shadow-none text-white transition-transform hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none"
                            aria-label="Next LEIA"
                          >
                            <ChevronRight size={32} strokeWidth={2.5} />
                          </button>

                          {/* Dots indicator */}
                          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                            {leiasItems.map((_, index) => (
                              <button
                                key={index}
                                onClick={() => setActiveLeiaIndex(index)}
                                className={`h-2 rounded-full transition-all ${
                                  index === activeLeiaIndex
                                    ? 'w-6 bg-white'
                                    : 'w-2 bg-white/50 hover:bg-white/75'
                                }`}
                                aria-label={`Go to LEIA ${index + 1}`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Contenido de texto */}
                    <div className="space-y-3">
                      <h3 className="text-2xl md:text-3xl font-semibold text-secondary-900 dark:text-white">
                        {leiasItems[activeLeiaIndex].name}
                      </h3>
                      <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed">
                        {leiasItems[activeLeiaIndex].description}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => window.open(leiasItems[activeLeiaIndex].link, '_blank')}
                          className="modern-button w-full sm:w-auto hover:scale-105"
                        >
                          <span>Try Out!</span>
                        </button>
                        <Link
                          to="/docs/featured-leias/"
                          className="modern-button w-full sm:w-auto hover:scale-105 text-center"
                        >
                          <span>See more examples</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
            {/* Universities Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
              className="mt-10 w-full max-w-3xl mx-auto"
            >
              <h4 className="text-lg md:text-xl font-semibold text-secondary-900 dark:text-white mb-5 text-center">
                Used By
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {universityItems.map((university) => (
                  <div
                    key={university.name}
                    className="flex flex-col items-center justify-between gap-3 px-1 py-2"
                  >
                    <img
                      src={withBaseUrl(university.icon)}
                      alt={`Logo de ${university.name}`}
                      className="w-24 h-24 object-contain"
                      loading="lazy"
                    />
                    <span className="text-sm text-secondary-700 dark:text-secondary-200 text-center">{university.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            {/*Explanation of highlighted features*/}
            <div className="mt-12 space-y-6 max-w-5xl mx-auto">
              {featureTemplates.map((template, index) => (
                <motion.article
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.45 + index * 0.1, ease: "easeOut" }}
                  className="p-5 md:p-6 rounded-2xl bg-white/70 dark:bg-secondary-900/70 border border-secondary-200/60 dark:border-secondary-700/50 shadow-sm"
                >
                  <h3 className="text-xl md:text-2xl font-semibold text-secondary-900 dark:text-white text-center mb-5">
                    {template.title}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">
                    <div className="relative w-full rounded-xl overflow-hidden shadow-md group">
                      <div className="relative h-52 md:h-56">
                        <AnimatePresence mode="sync" initial={false}>
                          <motion.video
                            key={`${template.id}-${activeClipByTemplate[template.id] ?? 0}`}
                            src={template.clips[activeClipByTemplate[template.id] ?? 0].src}
                            poster={template.clips[activeClipByTemplate[template.id] ?? 0].poster}
                            aria-label={template.clips[activeClipByTemplate[template.id] ?? 0].label}
                            className="absolute inset-0 w-full h-full object-cover bg-white"
                            autoPlay={!reduceMotion}
                            controls={!!reduceMotion}
                            loop
                            muted
                            playsInline
                            preload={reduceMotion ? 'none' : 'auto'}
                            initial={{ opacity: 0, scale: 1.01 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.99 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                          />
                        </AnimatePresence>
                      </div>

                      { template.clips.length>1 && (<button 
                        type="button"
                        onClick={() => goToClip(template.id, template.clips.length, 'prev')}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-0 bg-transparent border-0 shadow-none text-black transition-transform hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none"
                        disabled={template.clips.length <= 1}
                        aria-label={`Previous clip for ${template.title}`}
                      >
                        <ChevronLeft size={32} strokeWidth={2.5} />
                      </button>)}

                      { template.clips.length>1 && (<button
                        type="button"
                        onClick={() => goToClip(template.id, template.clips.length, 'next')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-0 bg-transparent border-0 shadow-none text-black transition-transform hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed focus:outline-none"
                        disabled={template.clips.length <= 1}
                        aria-label={`Next clip for ${template.title}`}
                      >
                        <ChevronRight size={32} strokeWidth={2.5} />
                      </button>)}
                    </div>

                    <p className="text-secondary-600 dark:text-secondary-300 leading-relaxed text-left">
                      {template.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom gradient fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent dark:from-secondary-950 dark:to-transparent z-0"></div>
    </section>
  )
}

export default Hero
