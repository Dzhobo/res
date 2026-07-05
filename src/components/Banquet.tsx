import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
  Calendar,
} from "lucide-react";

const galleryImages = [
  {
    src: "https://23basok.ru/storage/banquets/img01.jpg",
    label: "Банкетный зал",
  },
  {
    src: "https://23basok.ru/storage/banquets/img04.jpg",
    label: "Интерьер зала",
  },
  {
    src: "https://23basok.ru/storage/banquets/img12.jpg",
    label: "Праздничная сервировка",
  },
  {
    src: "https://23basok.ru/storage/banquets/img13.jpg",
    label: "Общий вид",
  },
  {
    src: "https://23basok.ru/storage/banquets/img15.jpg",
    label: "Общий вид 2",
  },
  {
    src: "https://23basok.ru/storage/banquets/events/569902511_18409342648187171_2236012894322745104_n.jpg",
    label: "Мероприятие",
  },
  {
    src: "https://23basok.ru/storage/banquets/events/570091878_18409342714187171_5140851625057135065_n.jpg",
    label: "Праздничный вечер",
  },
  {
    src: "https://23basok.ru/storage/banquets/events/571357179_18409342663187171_179013302498080968_n.jpg",
    label: "Торжество",
  },
];

const features = [
  { title: "До 80 гостей", desc: "Уютный зал для торжеств любого масштаба" },
  { title: "Караоке", desc: "Сцена и профессиональное звуковое оборудование" },
  { title: "Рядом база СОК", desc: "Праздник на природе и банкет у нас" },
  { title: "Гибкое меню", desc: "Японская и европейская кухня на выбор" },
];

const eventsList = [
  "Дни рождения",
  "Юбилеи",
  "Корпоративы",
  "Свадьбы",
  "Конференции",
];

const packages = [
  {
    title: "Детский банкет",
    price: "от 3 000 р.",
    per: "/ чел.",
    features: [
      "Блюда на выбор по детскому меню",
      "Безалкогольные напитки",
      "Десерты",
      "Музыкальная аппаратура",
    ],
    buttonText: "Заказать банкет",
  },
  {
    title: "Взрослый банкет",
    price: "от 4 500 р.",
    per: "/ чел.",
    features: [
      "Блюда на выбор по банкетному меню",
      "Безалкогольные и алкогольные напитки",
      "Закуски",
      "Караоке, музыкальная аппаратура",
    ],
    buttonText: "Заказать банкет",
    popular: true,
  },
  {
    title: "Мероприятие под ключ",
    price: "от 100 000 р.",
    per: "",
    features: [
      "Индивидуальное составление меню",
      "Ведущий мероприятия",
      "DJ",
      "Музыкальное и световое сопровождение",
      "Караоке",
    ],
    buttonText: "Заказать банкет",
  },
];

export default function Banquet() {
  const [current, setCurrent] = useState(0);
  // Состояние для хранения ссылки открытого в данный момент видео
  const [activeEmbedUrl, setActiveEmbedUrl] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const prev = () =>
    setCurrent((c) => (c === 0 ? galleryImages.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === galleryImages.length - 1 ? 0 : c + 1));

  const scrollToContacts = () => {
    document.querySelector("#contacts")?.scrollIntoView({ behavior: "smooth" });
  };

  // Конфигурация твоих 3-х видеоклипов
  const clips = [
    {
      title: "Выпускной",
      embedUrl:
        "https://vk.com/clip_ext.php?oid=303115136&id=456239033&hash=c0b761fd9c267312", // Например: https://vk.com/video_ext.php?oid=...
      posterUrl: "/obl/vup.jpg",
    },
    {
      title: "Атмосфера праздника",
      embedUrl:
        "https://vk.com/clip_ext.php?oid=303115136&id=456239034&hash=501dc4ab5e1812ac",
      posterUrl: "/obl/atmosh.jpg",
    },
    {
      title: "Живые моменты",
      embedUrl:
        "https://vk.com/clip_ext.php?oid=303115136&id=456239035&hash=8efb81ae2efa01b8",
      posterUrl: "/obl/zhiv.jpg",
    },
  ];

  return (
    <section
      id="banquet"
      ref={ref}
      className="relative py-32 bg-zinc-950 overflow-hidden border-b border-zinc-900"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-16 items-start mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-amber-400" />
              <span className="text-amber-400 text-xs tracking-[0.4em] uppercase font-medium">
                Мероприятия
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-thin text-white leading-tight mb-8">
              Банкетный зал
              <br />
              <span className="font-semibold text-amber-400">
                до 80 человек
              </span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-10 font-light">
              Отличное место для любого мероприятия: от выпускных и корпоративов
              до роскошных свадеб. Уютная атмосфера, караоке, музыка и
              персонализированное обслуживание сделают ваш день незабываемым.
            </p>
            <motion.button
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 40px rgba(245,158,11,0.3)",
              }}
              whileTap={{ scale: 0.97 }}
              onClick={scrollToContacts}
              className="flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-semibold tracking-widest uppercase text-sm rounded-full transition-all duration-300"
            >
              <Sparkles size={16} />
              Забронировать зал
            </motion.button>
          </motion.div>

          {/* Features grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 pt-8"
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-amber-900/60 hover:bg-amber-950/10 transition-all duration-300 group"
              >
                <div className="w-8 h-1 bg-amber-500 rounded mb-4 group-hover:w-12 transition-all duration-300" />
                <h4 className="text-white font-semibold text-sm mb-2">
                  {f.title}
                </h4>
                <p className="text-zinc-500 text-xs leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="relative rounded-3xl overflow-hidden mb-24"
        >
          <div className="relative h-[300px] sm:h-[400px] md:h-[600px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current}
                src={galleryImages[current].src}
                alt={galleryImages[current].label}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />

            {/* Label */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute bottom-8 left-8 text-white"
              >
                <p className="text-amber-400 text-xs tracking-widest uppercase mb-1">
                  {current + 1} / {galleryImages.length}
                </p>
                <p className="text-2xl font-light">
                  {galleryImages[current].label}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="absolute bottom-8 right-8 flex gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prev}
                className="w-12 h-12 rounded-full border border-zinc-500/50 bg-zinc-950/50 backdrop-blur-sm flex items-center justify-center text-white hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
              >
                <ChevronLeft size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={next}
                className="w-12 h-12 rounded-full border border-zinc-500/50 bg-zinc-950/50 backdrop-blur-sm flex items-center justify-center text-white hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
              >
                <ChevronRight size={20} />
              </motion.button>
            </div>

            {/* Dots */}
            <div className="absolute top-8 right-8 flex gap-2">
              {galleryImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? "w-6 h-2 bg-amber-400"
                      : "w-2 h-2 bg-zinc-500 hover:bg-zinc-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* ОБНОВЛЕННЫЙ БЛОК: ИНТЕРАКТИВНАЯ ВИДЕОГАЛЕРЕЯ (ВМЕСТО СТАРЫХ КНОПОК) */}
        <div className="mb-24 max-w-5xl mx-auto">
          <h3 className="text-center text-amber-400 text-sm tracking-[0.3em] uppercase font-medium mb-4">
            Видеогалерея
          </h3>
          <h4 className="text-center text-2xl font-light text-white mb-12">
            Загляните на наши банкеты изнутри
          </h4>

          {/* Сетка из 3-х вертикальных карточек формата Reels (9:16) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-4">
            {clips.map((clip, idx) => (
              <div
                key={idx}
                onClick={() => setActiveEmbedUrl(clip.embedUrl)}
                className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-zinc-800 cursor-pointer group hover:border-amber-500/50 transition-all duration-300 shadow-lg"
              >
                {/* Обложка карточки */}
                <img
                  src={clip.posterUrl}
                  alt={clip.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />

                {/* Кнопка запуска Play */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-amber-500/90 flex items-center justify-center text-zinc-950 group-hover:bg-amber-400 group-hover:scale-110 transition-all duration-300 shadow-md pl-1">
                    ▶
                  </div>
                </div>

                {/* Инфо-плашка внизу */}
                <div className="absolute bottom-6 left-6 right-6 text-left">
                  <h5 className="text-white font-medium text-lg mt-3 group-hover:text-amber-300 transition-colors">
                    {clip.title}
                  </h5>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ВСПЛЫВАЮЩИЙ СТОРОННИЙ ПЛЕЕР (МОДАЛКА НА ВЕСЬ ЭКРАН) */}
        <AnimatePresence>
          {activeEmbedUrl && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setActiveEmbedUrl(null)}
            >
              {/* Кнопка закрытия */}
              <button
                className="absolute top-6 right-6 text-zinc-400 hover:text-white text-3xl font-thin z-50"
                onClick={() => setActiveEmbedUrl(null)}
              >
                ✕
              </button>

              {/* Окно плеера 9:16 */}
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="relative w-full max-w-[360px] aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl border border-zinc-800"
                onClick={(e) => e.stopPropagation()}
              >
                {/* iframe со встроенным плеером */}
                <iframe
                  src={`${activeEmbedUrl}&autoplay=1`}
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* НОВЫЙ БЛОК: Мероприятия с нами */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <h3 className="text-amber-400 text-sm tracking-[0.3em] uppercase font-medium mb-8">
            Мероприятия с нами
          </h3>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {eventsList.map((event, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-zinc-900/40 border border-zinc-800 text-zinc-300 font-light rounded-full text-sm hover:border-amber-500/50 transition-colors duration-300"
              >
                ✦ {event}
              </span>
            ))}
          </div>
        </motion.div>

        {/* НОВЫЙ БЛОК: Стоимость банкета */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -6 }}
              className={`relative flex flex-col justify-between p-8 rounded-3xl bg-zinc-900/30 border transition-all duration-300 ${
                pkg.popular
                  ? "border-amber-500/80 shadow-[0_0_30px_rgba(245,158,11,0.05)]"
                  : "border-zinc-800/80 hover:border-zinc-700"
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 text-[10px] uppercase font-bold tracking-widest px-4 py-1 rounded-full">
                  Популярно
                </span>
              )}

              <div>
                <h4 className="text-xl font-light tracking-wide text-zinc-200 mb-4">
                  {pkg.title}
                </h4>
                <div className="flex items-baseline mb-8 border-b border-zinc-800/50 pb-4">
                  <span className="text-3xl font-semibold text-amber-400 tracking-tight">
                    {pkg.price}
                  </span>
                  <span className="text-zinc-500 text-xs ml-1 font-light">
                    {pkg.per}
                  </span>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-zinc-400 font-light text-sm leading-relaxed"
                    >
                      <Check
                        size={14}
                        className="text-amber-500 mt-1 flex-shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={scrollToContacts}
                className={`w-full py-3.5 rounded-xl font-medium tracking-wider uppercase text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
                  pkg.popular
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 hover:opacity-90 font-semibold"
                    : "bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700 hover:text-white"
                }`}
              >
                <Calendar size={12} />
                {pkg.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
