import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Globe2 } from 'lucide-react';
import SectionWrapper from '@/components/SectionWrapper';

const advantages = [
  {
    icon: Sparkles,
    title: 'Обновлённая графика Source 2',
    description:
      'Движок Source 2 принёс честное освещение, реалистичные материалы и дымовые гранаты, которые реагируют на выстрелы и объём окружения. Узнаваемые карты стали выглядеть живыми, а сама картинка — заметно чище.',
    accent: 'text-accent-orange',
    borderColor: 'hover:border-accent-orange/40',
  },
  {
    icon: ShieldCheck,
    title: 'Честный античит',
    description:
      'VAC Live отслеживает подозрительную активность прямо во время матчей и мгновенно отключает мошенников из игры. Результаты таких матчей аннулируются, чтобы честные игроки не теряли рейтинг.',
    accent: 'text-accent-blue',
    borderColor: 'hover:border-accent-blue/40',
  },
  {
    icon: Globe2,
    title: 'Киберспорт мирового уровня',
    description:
      'Мажорные турниры собирают стадионы и миллионы зрителей онлайн. Открытая квалификация означает, что путь от матчмейкинга до сцены мажора теоретически доступен каждому игроку.',
    accent: 'text-accent-orange',
    borderColor: 'hover:border-accent-orange/40',
  },
];

export default function WhyCs2() {
  return (
    <SectionWrapper id="why" className="py-24">
      <div className="text-center">
        <p className="section-accent mb-3">Преимущества</p>
        <h2 className="section-heading">Почему CS2</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Три причины, по которым Counter-Strike уже больше двадцати лет
          остаётся эталоном соревновательного шутера.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {advantages.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: 'easeOut' }}
            whileHover={{ y: -8 }}
            className={`glass-card p-8 transition-colors duration-300 ${item.borderColor}`}
          >
            <div className="mb-6 inline-flex rounded-lg border border-white/10 bg-white/5 p-3">
              <item.icon className={`h-7 w-7 ${item.accent}`} />
            </div>
            <h3 className="font-heading text-xl font-semibold uppercase tracking-wider text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
