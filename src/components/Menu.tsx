import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  ShoppingCart,
  Sparkles,
} from "lucide-react";

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  img: string;
  desc: string;
  weight: string;
}

// Премиальная подборка по 5 блюд для демонстрации руководству
export const menuItems: MenuItem[] = [
  // --- РОЛЛЫ ---
  {
    id: 1,
    name: "Калифорния",
    price: 420,
    category: "Роллы",
    weight: "230г",
    desc: "Нори, снежный краб, свежий огурец, авокадо, масаго красная.",
    img: "/menu/rolls/california.png",
  },
  {
    id: 2,
    name: "Филадельфия Роял",
    price: 800,
    category: "Роллы",
    weight: "300г",
    desc: "Толстый слой охлажденного лосося, нежный творожный сыр, огурец, масаго красная",
    img: "/menu/rolls/filadelf_royal.png",
  },
  {
    id: 3,
    name: "Эйфория",
    price: 820,
    category: "Роллы",
    weight: "230г",
    desc: "Нори, сыр сливочный, креветка, огурец свежий, лосось, тыквенные семечки, соус унаги.",
    img: "/menu/rolls/eiforia.png",
  },
  {
    id: 4,
    name: "Шрек",
    price: 450,
    category: "Роллы",
    weight: "300г",
    desc: "Нори, сыр сливочный, томаго, огурец свежий, лосось, соус сырный, масаго зеленая, кунжут, соус унаги.",
    img: "/menu/rolls/shrek.png",
  },

  // --- ПИЦЦА ---
  {
    id: 6,
    name: "Итальяночка",
    price: 700,
    category: "Пицца",
    weight: "500г",
    desc: "Моцарелла, ветчина, шампиньоны, помидоры, курица копченая, лук зеленый, соус белый чесночный.",
    img: "/menu/pizza/italia.jpg",
  },
  {
    id: 7,
    name: "Пепперони",
    price: 700,
    category: "Пицца",
    weight: "500г",
    desc: "Смесь сыров, колбаса, соус красный, маслины.",
    img: "/menu/pizza/peperoni.png",
  },
  {
    id: 8,
    name: "Цезарь",
    price: 700,
    category: "Пицца",
    weight: "500г",
    desc: "Cоус цезарь, смесь сыров, филе куриное, помидоры, пармезан, лист салата.",
    img: "/menu/pizza/sezar.png",
  },
  {
    id: 9,
    name: "Атлантика",
    price: 700,
    category: "Пицца",
    weight: "500г",
    desc: "Смесь сыров, морской коктейль, фетакса, соус песто, помидор свежий.",
    img: "/menu/pizza/atlantika.png",
  },

  // --- БУРГЕРЫ ---
  {
    id: 11,
    name: "Бургер с курицей",
    price: 560,
    category: "Бургеры",
    weight: "485г",
    desc: "Лист салата, помидоры, огурцы м/сольные, сыр Чеддар, соус барбекю, соус бургерный, картофель фри жареный, куриная отбивная.",
    img: "/menu/burger/chiken_bur.png",
  },
  {
    id: 12,
    name: "Бургер Жадина-Говядина",
    price: 600,
    category: "Бургеры",
    weight: "470г",
    desc: "Котлета говяжья, лук синий, лист салата, помидоры, огурцы, сыр Чеддер, соус барбекю, соус бургерный, картофель фри жареный.",
    img: "/menu/burger/gov_bur.png",
  },

  // --- ЗАКУСКИ ---
  {
    id: 16,
    name: "Мидии Киви запеченные с сыром и томатами",
    price: 800,
    category: "Закуски",
    weight: "330г",
    desc: "Моцарелла, укроп, петрушка, лимон, специи в ассортименте, базилик, помидоры",
    img: "/menu/zakuski/midii_zapech.png",
  },
  {
    id: 17,
    name: "Мидии черноморские в сливочном соусе",
    price: 700,
    category: "Закуски",
    weight: "330г.",
    desc: "Сливки, соус Ворчестер, лимон, специи а ассортименте, лист салата.",
    img: "/menu/zakuski/midii_sliv.png",
  },
];

const categories = ["Все", "Роллы", "Пицца", "Бургеры", "Закуски"];

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
  addedIds: Set<number>;
}

export default function Menu({ onAddToCart, addedIds }: MenuProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const scrollRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState("Все");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Фильтрация блюд по выбранной категории
  const filteredItems =
    activeCategory === "Все"
      ? menuItems.filter(
          (item, index, self) =>
            self.findIndex((t) => t.category === item.category) === index
        )
      : menuItems.filter((item) => item.category === activeCategory);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  // Вызываем обновление стрелочек при смене категории
  useEffect(() => {
    setTimeout(updateScrollState, 100);
  }, [activeCategory]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 340 : -340, behavior: "smooth" });
  };

  return (
    <section
      id="delivery"
      ref={ref}
      className="relative py-32 bg-zinc-950 overflow-hidden border-b border-zinc-900"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-800/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Шапка раздела */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-px bg-amber-400" />
              <div className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-amber-400" />
                <span className="text-amber-400 text-xs tracking-[0.4em] uppercase font-medium">
                  Гастрономия
                </span>
              </div>
            </div>
            <h2 className="text-5xl md:text-6xl font-thin text-white leading-tight">
              Меню
              <br />
              <span className="font-semibold text-amber-400">доставки</span>
            </h2>
          </motion.div>

          {/* Управление и стрелки */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 self-end md:self-auto"
          >
            <p className="text-zinc-500 text-sm font-light hidden sm:block">
              Доставка за 45–60 минут
            </p>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className="w-12 h-12 rounded-full border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm flex items-center justify-center text-zinc-400 hover:border-amber-400 hover:text-amber-400 disabled:opacity-20 transition-all duration-300"
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className="w-12 h-12 rounded-full border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm flex items-center justify-center text-zinc-400 hover:border-amber-400 hover:text-amber-400 disabled:opacity-20 transition-all duration-300"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Переключатель категорий (Вкладки) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-2 md:gap-3 mb-12 overflow-x-auto pb-3 scrollbar-none"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-widest transition-all duration-300 border whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 border-transparent font-semibold shadow-[0_0_25px_rgba(245,158,11,0.15)]"
                  : "bg-zinc-900/30 text-zinc-400 border-zinc-800/60 hover:text-white hover:border-zinc-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Карусель блюд */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div
            ref={scrollRef}
            onScroll={updateScrollState}
            className="flex gap-6 overflow-x-auto pb-6 scroll-smooth hide-scrollbar"
            style={{ scrollbarWidth: "none" }}
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="flex-shrink-0 w-72 rounded-3xl overflow-hidden border border-zinc-900 bg-zinc-900/30 hover:border-zinc-800 transition-all duration-300 group flex flex-col justify-between shadow-xl"
                >
                  {/* Изображение блюда */}
                  <div className="relative h-48 overflow-hidden bg-zinc-950">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                      src={item.img}
                      alt={item.name}
                      className="w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />

                    {/* Метка категории */}
                    <span className="absolute top-3 left-3 text-[10px] bg-zinc-950/80 text-amber-400 border border-zinc-800 px-3 py-1 rounded-full backdrop-blur-md font-medium tracking-wider uppercase">
                      {item.category}
                    </span>

                    {/* Вес блюда */}
                    <span className="absolute top-3 right-3 text-[10px] bg-zinc-950/80 text-zinc-400 border border-zinc-800 px-2.5 py-1 rounded-full backdrop-blur-md font-light">
                      {item.weight}
                    </span>
                  </div>

                  {/* Описание и цена */}
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div className="mb-4">
                      <h4 className="text-zinc-100 font-light text-base mb-2 group-hover:text-amber-400 transition-colors duration-300 tracking-wide">
                        {item.name}
                      </h4>
                      <p className="text-zinc-500 text-xs font-light leading-relaxed min-h-[32px]">
                        {item.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-zinc-900/60">
                      <span className="text-amber-400 font-semibold text-lg tracking-tight">
                        {item.price.toLocaleString("ru-RU")} ₽
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onAddToCart(item)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] uppercase tracking-widest font-medium transition-all duration-300 ${
                          addedIds.has(item.id)
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold"
                            : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-500 hover:text-zinc-950 hover:border-transparent"
                        }`}
                      >
                        {addedIds.has(item.id) ? (
                          <>
                            <ShoppingCart size={11} />
                            Добавлено
                          </>
                        ) : (
                          <>
                            <Plus size={11} />В корзину
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
