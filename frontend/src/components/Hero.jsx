import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Sparkles,
  Zap,
  Bot,
  Code,
  Database,
  Globe,
  Shield,
  Workflow,
  MessageSquare,
} from 'lucide-react'
import { config } from '../config'

const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

// ============================================================
// ORBIT TECHNOLOGIES
// ============================================================

const orbitNodes = [
  {
    angle: 0,
    label: 'AI',
    icon: Bot,
    color: 'from-blue-500 to-cyan-400',
  },
  {
    angle: 45,
    label: 'API',
    icon: Code,
    color: 'from-purple-500 to-pink-400',
  },
  {
    angle: 90,
    label: 'n8n',
    icon: Workflow,
    color: 'from-orange-500 to-red-400',
  },
  {
    angle: 135,
    label: 'Web',
    icon: Globe,
    color: 'from-green-500 to-emerald-400',
  },
  {
    angle: 180,
    label: 'DB',
    icon: Database,
    color: 'from-yellow-500 to-amber-400',
  },
  {
    angle: 225,
    label: 'Test',
    icon: Shield,
    color: 'from-indigo-500 to-violet-400',
  },
  {
    angle: 270,
    label: 'Auto',
    icon: Zap,
    color: 'from-rose-500 to-pink-400',
  },
  {
    angle: 315,
    label: 'Chat',
    icon: MessageSquare,
    color: 'from-teal-500 to-cyan-400',
  },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">

      {/* ====================================================== */}
      {/* BACKGROUND */}
      {/* ====================================================== */}

      <div className="absolute inset-0 pointer-events-none">

        {/* Main glow */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[var(--color-primary)]/5 rounded-full blur-3xl" />

        {/* Secondary glow */}
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[var(--color-accent)]/5 rounded-full blur-3xl" />

      </div>

      <div className="max-w-7xl mx-auto section-padding w-full relative z-10">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >

          {/* ================================================== */}
          {/* LEFT CONTENT */}
          {/* ================================================== */}

          <div className="order-2 lg:order-1">

            {/* Badge */}

            <motion.div
              variants={itemVariants}
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-[var(--color-primary)]/10
                border
                border-[var(--color-primary)]/20
                text-[var(--color-primary-light)]
                text-sm
                font-medium
                mb-6
              "
            >
              <Sparkles
                size={16}
                className="animate-pulse"
              />

              <span>
                AI • AUTOMATION • SOFTWARE
              </span>
            </motion.div>

            {/* Heading */}

            <motion.h1
              variants={itemVariants}
              className="
                text-4xl
                sm:text-5xl
                md:text-6xl
                lg:text-7xl
                font-bold
                text-white
                leading-[1.1]
                mb-6
                tracking-tight
              "
            >
              Building Smarter Software with{' '}

              <span className="gradient-text">
                AI & Automation
              </span>
            </motion.h1>

            {/* Description */}

            <motion.p
              variants={itemVariants}
              className="
                text-lg
                md:text-xl
                text-[var(--color-text-secondary)]
                leading-relaxed
                mb-8
                max-w-xl
              "
            >
              {config.secondaryTagline} Trivexa Labs builds intelligent
              automations, AI agents, modern web applications, scalable
              backend systems and reliable software solutions.
            </motion.p>

            {/* Buttons */}

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >

              <Link
                to="/projects"
                className="
                  btn-primary
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  group
                "
              >
                Explore Our Work

                <ArrowRight
                  size={18}
                  className="
                    group-hover:translate-x-1
                    transition-transform
                  "
                />
              </Link>

              <Link
                to="/contact"
                className="
                  btn-secondary
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                "
              >
                Let's Work Together
              </Link>

            </motion.div>

          </div>

          {/* ================================================== */}
          {/* RIGHT VISUAL */}
          {/* ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.85,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              order-1
              lg:order-2
              flex
              justify-center
              lg:justify-end
            "
          >

            <div
              className="
                relative
                w-[320px]
                h-[320px]
                md:w-[400px]
                md:h-[400px]
              "
            >

              {/* ================================================= */}
              {/* OUTER RING */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 45,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="
                  absolute
                  inset-0
                  rounded-full
                  border
                  border-white/20
                "
              />

              {/* ================================================= */}
              {/* MIDDLE RING */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="
                  absolute
                  inset-8
                  md:inset-10
                  rounded-full
                  border
                  border-[var(--color-primary)]/20
                "
              />

              {/* ================================================= */}
              {/* INNER RING */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="
                  absolute
                  inset-16
                  md:inset-20
                  rounded-full
                  border
                  border-[var(--color-accent)]/15
                "
              />

              {/* ================================================= */}
              {/* CENTER ATMOSPHERIC GLOW */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [0.15, 0.3, 0.15],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="
                  absolute
                  top-1/2
                  left-1/2
                  -translate-x-1/2
                  -translate-y-1/2
                  w-40
                  h-40
                  rounded-full
                  bg-gradient-to-br
                  from-blue-500/30
                  to-purple-500/30
                  blur-3xl
                "
              />

              {/* ================================================= */}
              {/* CONNECTION LINES */}
              {/* ================================================= */}

              <svg
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  pointer-events-none
                  z-0
                "
                viewBox="0 0 400 400"
                preserveAspectRatio="xMidYMid meet"
              >

                {orbitNodes.map((node, i) => {

                  const radius = 140

                  const rad =
                    (node.angle * Math.PI) / 180

                  const x =
                    200 +
                    Math.cos(rad) *
                    radius

                  const y =
                    200 +
                    Math.sin(rad) *
                    radius

                  return (
                    <motion.line
                      key={`line-${i}`}
                      x1="200"
                      y1="200"
                      x2={x}
                      y2={y}
                      stroke="rgba(96,165,250,0.12)"
                      strokeWidth="1"
                      strokeDasharray="3 6"
                      animate={{
                        opacity: [0.1, 0.35, 0.1],
                      }}
                      transition={{
                        duration: 3,
                        delay: i * 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  )
                })}

              </svg>

              {/* ================================================= */}
              {/* CENTER HUB */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 25px rgba(59,130,246,0.2)',
                    '0 0 55px rgba(139,92,246,0.4)',
                    '0 0 25px rgba(59,130,246,0.2)',
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="
                  absolute
                  top-1/2
                  left-1/2
                  -translate-x-1/2
                  -translate-y-1/2
                  w-20
                  h-20
                  md:w-24
                  md:h-24
                  rounded-2xl
                  bg-gradient-to-br
                  from-[var(--color-primary)]
                  to-[var(--color-accent)]
                  flex
                  items-center
                  justify-center
                  z-20
                "
              >

                <motion.div
                  animate={{
                    rotate: [0, 8, -8, 0],
                    scale: [1, 1.08, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <Sparkles
                    size={36}
                    className="text-white"
                  />
                </motion.div>

              </motion.div>

              {/* ================================================= */}
              {/* ORBIT NODES */}
              {/* ================================================= */}

              {orbitNodes.map((node, i) => {

                const radius = 140

                const rad =
                  (node.angle * Math.PI) / 180

                const x =
                  Math.cos(rad) *
                  radius

                const y =
                  Math.sin(rad) *
                  radius

                const Icon = node.icon

                return (
                  <div
                    key={`node-${i}`}
                    className="
                      absolute
                      w-12
                      h-12
                      z-10
                    "
                    style={{
                      left:
                        `calc(50% + ${x}px - 24px)`,

                      top:
                        `calc(50% + ${y}px - 24px)`,
                    }}
                  >

                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: 0,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      transition={{
                        duration: 0.5,
                        delay:
                          0.6 +
                          i * 0.08,
                        ease: [
                          0.22,
                          1,
                          0.36,
                          1,
                        ],
                      }}
                      whileHover={{
                        scale: 1.25,
                        rotate: 8,
                      }}
                      className={`
                        relative
                        w-11
                        h-11
                        md:w-12
                        md:h-12
                        rounded-xl
                        bg-gradient-to-br
                        ${node.color}
                        flex
                        flex-col
                        items-center
                        justify-center
                        text-white
                        shadow-xl
                        cursor-pointer
                        border
                        border-white/10
                      `}
                    >

                      <Icon size={16} />

                      <span
                        className="
                          text-[8px]
                          font-bold
                          mt-0.5
                          tracking-wide
                        "
                      >
                        {node.label}
                      </span>

                      {/* Hover shine */}

                      <div
                        className="
                          absolute
                          inset-0
                          rounded-xl
                          bg-white/20
                          opacity-0
                          hover:opacity-100
                          transition-opacity
                        "
                      />

                    </motion.div>

                  </div>
                )
              })}

              {/* ================================================= */}
              {/* OUTER PARTICLES */}
              {/* ================================================= */}

              {[...Array(8)].map((_, i) => {

                const angle =
                  i *
                  45 *
                  (Math.PI / 180)

                const radius = 180

                const x =
                  Math.cos(angle) *
                  radius

                const y =
                  Math.sin(angle) *
                  radius

                return (
                  <motion.div
                    key={`particle-${i}`}
                    initial={{
                      opacity: 0,
                      scale: 0,
                    }}
                    animate={{
                      opacity: [
                        0.15,
                        0.7,
                        0.15,
                      ],
                      scale: [
                        1,
                        1.5,
                        1,
                      ],
                    }}
                    transition={{
                      duration:
                        2.5 +
                        i * 0.3,
                      repeat: Infinity,
                      delay:
                        i * 0.15,
                      ease: 'easeInOut',
                    }}
                    className="
                      absolute
                      top-1/2
                      left-1/2
                      w-1.5
                      h-1.5
                      rounded-full
                      bg-[var(--color-primary)]
                      z-5
                    "
                    style={{
                      marginLeft:
                        `${x}px`,
                      marginTop:
                        `${y}px`,
                    }}
                  />
                )
              })}

              {/* ================================================= */}
              {/* SMALL ROTATING DOTS */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="
                  absolute
                  inset-5
                  rounded-full
                  pointer-events-none
                "
              >

                <div
                  className="
                    absolute
                    top-0
                    left-1/2
                    w-1
                    h-1
                    rounded-full
                    bg-purple-400
                  "
                />

                <div
                  className="
                    absolute
                    bottom-0
                    left-1/2
                    w-1
                    h-1
                    rounded-full
                    bg-blue-400
                  "
                />

              </motion.div>

            </div>

          </motion.div>

        </motion.div>

      </div>

    </section>
  )
}