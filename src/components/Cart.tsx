import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, Minus, Plus } from 'lucide-react';
import type { MenuItem } from './Menu';

interface CartItem extends MenuItem {
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
}

export default function Cart({ isOpen, onClose, items, onIncrease, onDecrease, onRemove }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/70 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-zinc-950 border-l border-zinc-800 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <ShoppingCart size={20} className="text-amber-400" />
                <h3 className="text-white font-semibold text-lg tracking-wide">Корзина</h3>
                {items.length > 0 && (
                  <span className="w-6 h-6 bg-amber-500 text-zinc-950 text-xs font-bold rounded-full flex items-center justify-center">
                    {items.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-500 transition-all"
              >
                <X size={18} />
              </motion.button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-64 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center mb-4">
                      <ShoppingCart size={24} className="text-zinc-600" />
                    </div>
                    <p className="text-zinc-500 font-light">Корзина пуста</p>
                    <p className="text-zinc-700 text-sm mt-1">Добавьте что-нибудь из меню</p>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-4 p-4 bg-zinc-900/80 rounded-xl border border-zinc-800"
                    >
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white text-sm font-medium mb-1 truncate">{item.name}</h4>
                        <p className="text-amber-400 font-bold text-sm">
                          {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                        </p>
                        <div className="flex items-center gap-3 mt-3">
                          <button
                            onClick={() => onDecrease(item.id)}
                            className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:border-amber-400 hover:text-amber-400 transition-all"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-white text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onIncrease(item.id)}
                            className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:border-amber-400 hover:text-amber-400 transition-all"
                          >
                            <Plus size={12} />
                          </button>
                          <button
                            onClick={() => onRemove(item.id)}
                            className="ml-auto text-zinc-600 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-zinc-800">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-zinc-400 font-light">Итого</span>
                  <span className="text-white text-2xl font-semibold">
                    {total.toLocaleString('ru-RU')} ₽
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(245,158,11,0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 font-semibold tracking-widest uppercase text-sm rounded-xl transition-all duration-300"
                >
                  Оформить заказ
                </motion.button>
                <p className="text-center text-zinc-600 text-xs mt-3">Доставка 45–60 минут</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
