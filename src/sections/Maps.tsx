import { motion } from 'framer-motion';
import SectionWrapper from '@/components/SectionWrapper';

const maps = [
  {
    name: 'Dust II',
    image:
      'https://images.pexels.com/photos/4679342/pexels-photo-4679342.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption:
      'Легендарная карта в ближневосточном стиле. Простая на вид, но с бездонной тактической глубиной — длинный, короткий и мид остаются спорными точками уже двадцать лет.',
  },
  {
    name: 'Mirage',
    image:
      'https://images.pexels.com/photos/412050/pexels-photo-412050.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption:
      'Марокканский город с чёткой структурой: дворик, мид и балкон. Самая популярная карта в рейтинговой очереди и обязательная тренировочная площадка для команд любого уровня.',
  },
  {
    name: 'Inferno',
    image:
      'https://images.pexels.com/photos/35818047/pexels-photo-35818047.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption:
      'Итальянская деревня с узкими улочками и знаменитой «банановой» зоной. Карта, где исход точки B чаще всего решают грамотно расставленные гранаты.',
  },
  {
    name: 'Nuke',
    image:
      'https://images.pexels.com/photos/28447274/pexels-photo-28447274.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption:
      'Атомная электростанция с вертикальной структурой: точка на крыше, вторая — в подвале. Один из самых сложных и самых интересных сценариев в игре.',
  },
];

export default function Maps() {
  return (
    <SectionWrapper id="maps" className="py-24">
      <div className="text-center">
        <p className="section-accent mb-3">Карты</p>
        <h2 className="section-heading">Арены сражений</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Каждая карта — это десятилетия отточенного баланса и собственный
          характер, который знают наизусть миллионы игроков.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {maps.map((map, i) => (
          <motion.article
            key={map.name}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.12, ease: 'easeOut' }}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-graphite-900 shadow-lg shadow-black/40"
          >
            <div className="relative h-64 overflow-hidden sm:h-72">
              <img
                src={map.image}
                alt={map.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/20 to-transparent" />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-heading text-2xl font-bold uppercase tracking-widest text-white">
                {map.name}
              </h3>
              <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-slate-300 opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                {map.caption}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
