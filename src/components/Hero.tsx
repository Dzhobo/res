import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollToDelivery = () => {
    document.querySelector("#delivery")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToBanquet = () => {
    document.querySelector("#banquet")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        {/* Видео для МОБИЛЬНЫХ (9:16) — скроется на компьютерах */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover md:hidden pointer-events-none"
        >
          <source src="/video/hero-video-mob.mp4" type="video/mp4" />
        </video>

        {/* Видео для КОМПЬЮТЕРОВ (16:9) — скроется на смартфонах */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/video/hero-video-pc.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/50 to-zinc-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/40 via-transparent to-zinc-950/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-4"
        >
          <span className="text-amber-400 text-sm tracking-[0.4em] uppercase font-medium">
            Краснодар
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-5xl md:text-6xl lg:text-7xl font-thin text-white leading-tight tracking-tight mb-6"
        >
          <span className="font-bold">Суши-бар «Басок»</span> —
          <span className="block font-semibold bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
            Вкус и Атмосфера
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-zinc-300 text-base md:text-lg font-light max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Японская и европейская кухня в Краснодаре. Доставка за 60 минут.
          Организуем ваш банкет на высшем уровне.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            whileHover={{
              scale: 1.04,
              boxShadow: "0 0 40px rgba(245,158,11,0.4)",
            }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToDelivery}
            className="px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-semibold tracking-widest uppercase text-sm rounded-full transition-all duration-300 min-w-[200px]"
          >
            Заказать еду
          </motion.button>
          <motion.button
            whileHover={{
              scale: 1.04,
              borderColor: "#f59e0b",
              color: "#f59e0b",
            }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToBanquet}
            className="px-10 py-4 border border-zinc-400 text-zinc-200 font-semibold tracking-widest uppercase text-sm rounded-full transition-all duration-300 min-w-[200px] hover:border-amber-400 hover:text-amber-400"
          >
            Забронировать зал
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToDelivery}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-zinc-400 hover:text-amber-400 transition-colors"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={32} strokeWidth={1.5} />
        </motion.div>
      </motion.button>
    </section>
  );
}
