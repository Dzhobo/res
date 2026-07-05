import { useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { Wine, Music, Clock, Star } from "lucide-react";

const pillars = [
  {
    icon: Wine,
    title: "Барная карта",
    desc: "Большой выбор напитков для гостей",
  },
  {
    icon: Music,
    title: "Караоке",
    desc: "Профессиональный звук в дни мероприятий",
  },
  {
    icon: Clock,
    title: "Под ваше событие",
    desc: "Работаем до завершения вашего торжества",
  },
  {
    icon: Star,
    title: "Рядом СОК",
    desc: "Идеальное дополнение к отдыху у бассейна",
  },
];

export default function Bar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="bar"
      ref={ref}
      className="relative py-32 bg-zinc-900 overflow-hidden"
    >
      {/* Atmospheric overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/20 via-transparent to-zinc-950/60 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-800/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-800/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-amber-400" />
            <span className="text-amber-400 text-xs tracking-[0.4em] uppercase font-medium">
              Эксклюзивный формат
            </span>
            <div className="w-12 h-px bg-amber-400" />
          </div>
          <h2 className="text-5xl md:text-6xl font-thin text-white leading-tight mb-6">
            Атмосферный
            <span className="block font-semibold text-amber-400">Бар</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-3xl mx-auto font-light leading-relaxed mb-12">
            Наше барное пространство функционирует в формате закрытого
            обслуживания
            <strong className="text-zinc-200 font-medium">
              {" "}
              специально для ваших банкетных мероприятий и торжеств
            </strong>
            . Отличная барная карта, караоке и премиальный звук станут идеальным
            сопровождением вашего праздника рядом с базой отдыха СОК.
          </p>

          {/* Изображение бара сразу после описания */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-3xl overflow-hidden max-w-5xl mx-auto h-[450px] md:h-[550px] border border-zinc-800 shadow-2xl"
          >
            <img
              src="https://23basok.ru/build/assets/bar-qJFTVGw1.webp"
              alt="Интерьер бара Басок"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 via-transparent to-transparent" />
          </motion.div>
        </motion.div>

        {/* Pillars (Иконки с фишками бара) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="text-center p-6 rounded-2xl border border-zinc-800 bg-zinc-950/50 hover:border-amber-900/60 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-amber-950/40 flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-900/40 transition-colors duration-300">
                <p.icon size={20} className="text-amber-400" />
              </div>
              <h4 className="text-white font-semibold text-sm mb-2">
                {p.title}
              </h4>
              <p className="text-zinc-500 text-xs">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
