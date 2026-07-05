import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  Send,
  CheckCircle,
  UtensilsCrossed,
} from "lucide-react";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  return (
    <footer
      id="contacts"
      ref={ref}
      className="relative bg-zinc-950 pt-32 pb-12 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-700/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Top section */}
        <div className="grid md:grid-cols-2 gap-20 mb-24">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-amber-400" />
              <span className="text-amber-400 text-xs tracking-[0.4em] uppercase font-medium">
                Забронировать
              </span>
            </div>
            <h3 className="text-4xl font-thin text-white mb-4 leading-tight">
              Оставьте заявку
              <br />
              <span className="font-semibold text-amber-400">
                на бронирование
              </span>
            </h3>
            <p className="text-zinc-500 text-sm mb-10 leading-relaxed">
              Ответим в течение 30 минут и согласуем все детали вашего события
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center mb-6">
                  <CheckCircle size={32} className="text-amber-400" />
                </div>
                <h4 className="text-white text-2xl font-light mb-3">
                  Заявка отправлена!
                </h4>
                <p className="text-zinc-400 text-sm">
                  Мы свяжемся с вами в ближайшее время
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Ваше имя"
                    required
                    className="col-span-2 sm:col-span-1 px-5 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-amber-500 transition-colors duration-300"
                  />
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Телефон"
                    type="tel"
                    required
                    className="col-span-2 sm:col-span-1 px-5 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-amber-500 transition-colors duration-300"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    placeholder="Дата события"
                    type="date"
                    className="col-span-2 sm:col-span-1 px-5 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-amber-500 transition-colors duration-300 [color-scheme:dark]"
                  />
                  <select
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    className="col-span-2 sm:col-span-1 px-5 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-amber-500 transition-colors duration-300 appearance-none text-zinc-400"
                  >
                    <option value="">Кол-во гостей</option>
                    <option value="1-20">До 20 человек</option>
                    <option value="20-50">20–50 человек</option>
                    <option value="50-80">50–80 человек</option>
                  </select>
                </div>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Расскажите о вашем событии..."
                  rows={4}
                  className="w-full px-5 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-amber-500 transition-colors duration-300 resize-none"
                />
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 30px rgba(245,158,11,0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-semibold tracking-widest uppercase text-sm rounded-xl transition-all duration-300 disabled:opacity-60"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-zinc-950/30 border-t-zinc-950 rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={16} />
                      Отправить заявку
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="pt-8"
          >
            <div className="space-y-10">
              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-full bg-amber-950/40 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-amber-400" />
                </div>
                <div>
                  <h5 className="text-white font-semibold mb-2">Адрес</h5>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Краснодар, посёлок Краснодарский, 63/1
                  </p>
                  <p className="text-zinc-600 text-xs mt-2">
                    Рядом с базой отдыха «СОК»
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-full bg-amber-950/40 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-amber-400" />
                </div>
                <div>
                  <h5 className="text-white font-semibold mb-2">Телефон</h5>
                  <a
                    href="tel:+79892917000"
                    className="text-zinc-400 text-sm hover:text-amber-400 transition-colors"
                  >
                    +7 (989) 291-70-00
                  </a>
                  <p className="text-zinc-600 text-xs mt-1">
                    Доставка и бронирование
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-12 h-12 rounded-full bg-amber-950/40 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-amber-400" />
                </div>
                <div>
                  <h5 className="text-white font-semibold mb-2">Часы работы</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between gap-8">
                      <span className="text-zinc-500">Ежедневно</span>
                      <span className="text-zinc-300">11:00 – 23:00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div>
                <h5 className="text-white font-semibold mb-4">Мы в соцсетях</h5>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: "Instagram" },
                    { icon: Send, label: "Telegram" },
                  ].map(({ icon: Icon, label }) => (
                    <motion.a
                      key={label}
                      href="#"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
                      aria-label={label}
                    >
                      <Icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-zinc-800/60 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center">
              <UtensilsCrossed size={14} className="text-zinc-950" />
            </div>
            <span className="text-zinc-400 text-sm font-light">
              Суши-бар{" "}
              <span className="text-amber-400 font-semibold">«Басок»</span>
            </span>
          </div>
          <p className="text-zinc-600 text-xs text-center">
            © 2024 Суши-бар «Басок». Все права защищены.
          </p>
          <div className="flex gap-6 text-xs text-zinc-600">
            <a href="#" className="hover:text-zinc-400 transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#" className="hover:text-zinc-400 transition-colors">
              Пользовательское соглашение
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
