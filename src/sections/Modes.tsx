import { motion } from 'framer-motion';
import { Trophy, Crown, Skull } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const modes = [
  {
    icon: Trophy,
    title: 'Соревновательный',
    description:
      'Классический режим 5 на 5 с таймерами раундов и экономикой. Побеждает команда, выигравшая 13 раундов. Рейтинг здесь растёт медленно, но каждая победа действительно чего-то стоит.',
    accent: 'text-accent-orange',
  },
  {
    icon: Crown,
    title: 'Премьер-режим',
    description:
      'Продвинутая соревновательная система с мировым рейтингом (CS Rating) и картой на выбор. Сезоны, глобальная таблица лидеров и матчи против игроков вашего уровня.',
    accent: 'text-accent-blue',
  },
  {
    icon: Skull,
    title: 'Deathmatch',
    description:
      'Быстрый бой без границ: возрождение в любой момент, мгновенная смена оружия и постоянный экшен. Идеальный режим, чтобы разогреть аим перед важным матчем.',
    accent: 'text-accent-orange',
  },
];

export default function Modes() {
  return (
    <SectionWrapper id="modes" className="py-24">
      <div className="text-center">
        <p className="section-accent mb-3">Игровые режимы</p>
        <h2 className="section-heading">Выбери свой бой</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          От хардкорных матчей до разогрева перед игрой — в CS2 каждый найдёт
          режим под своё настроение.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {modes.map((mode, i) => (
          <motion.div
            key={mode.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: 'easeOut' }}
            whileHover={{ y: -8 }}
            className="glass-card group p-8 transition-colors duration-300 hover:border-accent-orange/40"
          >
            <div className="mb-6 inline-flex rounded-lg border border-white/10 bg-white/5 p-3">
              <mode.icon className={`h-7 w-7 ${mode.accent}`} />
            </div>
            <h3 className="font-heading text-2xl font-semibold uppercase tracking-wider text-white">
              {mode.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {mode.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
