import { motion } from 'framer-motion';
import { Play, ChevronDown } from 'lucide-react';

const HERO_IMAGE =
  'https://images.pexels.com/photos/30403108/pexels-photo-30403108.jpeg?auto=compress&cs=tinysrgb&w=1920';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt=""
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-graphite-950/80 via-graphite-950/60 to-graphite-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(13,17,23,0.85)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          custom={0.1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="section-accent mb-4"
        >
          Valve Corporation · 2023
        </motion.p>

        <motion.h1
          custom={0.25}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-heading text-6xl font-bold uppercase leading-[1.05] tracking-wider text-white sm:text-7xl lg:text-8xl"
        >
          Counter-<span className="text-accent-orange">Strike</span> 2
        </motion.h1>

        <motion.p
          custom={0.4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 font-heading text-xl font-medium uppercase tracking-[0.35em] text-accent-blue sm:text-2xl"
        >
          Тактика. Точность. Победа.
        </motion.p>

        <motion.p
          custom={0.55}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          Легендарный тактический шутер, полностью переработанный на движке
          Source 2. Новый уровень графики, честная соревновательная система и
          миллионы игроков по всему миру.
        </motion.p>

        <motion.div
          custom={0.7}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#modes"
            className="w-full rounded-md bg-accent-orange px-10 py-4 font-heading text-lg font-semibold uppercase tracking-widest text-white shadow-lg shadow-accent-orange/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-orange-dark hover:shadow-xl hover:shadow-accent-orange/40 sm:w-auto"
          >
            Играть бесплатно
          </a>
          <a
            href="#modes"
            className="group flex w-full items-center justify-center gap-2 rounded-md border border-accent-blue/60 px-10 py-4 font-heading text-lg font-semibold uppercase tracking-widest text-accent-blue transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-blue/10 sm:w-auto"
          >
            <Play className="h-5 w-5 fill-current" />
            Смотреть трейлер
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#modes"
        aria-label="Прокрутить вниз"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 transition-colors hover:text-accent-orange"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" />
      </motion.a>
    </section>
  );
}
