import { motion } from 'framer-motion';
import SectionWrapper from '@/components/SectionWrapper';

const weapons = [
  {
    name: 'AK-47',
    image:
      'https://images.pexels.com/photos/889709/pexels-photo-889709.jpeg?auto=compress&cs=tinysrgb&w=900',
    specs: 'Урон 36 · Скорострельность 600 в/мин · $2700',
    note: 'Одно попадание в голову — гарантированный килл даже в шлеме.',
  },
  {
    name: 'AWP',
    image:
      'https://images.pexels.com/photos/6090789/pexels-photo-6090789.jpeg?auto=compress&cs=tinysrgb&w=900',
    specs: 'Урон 115 · Магазин 10 патронов · $4750',
    note: 'Снайперская винтовка, которая решает исход раунда одним выстрелом.',
  },
  {
    name: 'M4A4',
    image:
      'https://images.pexels.com/photos/6621959/pexels-photo-6621959.jpeg?auto=compress&cs=tinysrgb&w=900',
    specs: 'Урон 33 · Скорострельность 666 в/мин · $3100',
    note: 'Основная винтовка спецназа: точная, скорострельная и предсказуемая.',
  },
  {
    name: 'USP-S',
    image:
      'https://images.pexels.com/photos/8108721/pexels-photo-8108721.jpeg?auto=compress&cs=tinysrgb&w=900',
    specs: 'Урон 35 · Магазин 12 патронов · $200',
    note: 'Тихий стартовый пистолет с убийственной точностью на ближней дистанции.',
  },
];

export default function Weapons() {
  return (
    <SectionWrapper id="weapons" className="py-24">
      <div className="text-center">
        <p className="section-accent mb-3">Арсенал</p>
        <h2 className="section-heading">Оружие и экипировка</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Баланс экономики и огневой мощи: правильный закуп в нужный момент
          может перевернуть всю игру.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {weapons.map((weapon, i) => (
          <motion.div
            key={weapon.name}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
            whileHover={{ y: -6 }}
            className="glass-card group overflow-hidden"
          >
            <div className="relative h-40 overflow-hidden">
              <img
                src={weapon.image}
                alt={weapon.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite-900 to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="font-heading text-xl font-semibold uppercase tracking-widest text-white">
                {weapon.name}
              </h3>
              <p className="mt-2 font-mono text-xs font-medium uppercase tracking-wide text-accent-blue">
                {weapon.specs}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {weapon.note}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
