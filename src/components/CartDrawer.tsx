import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, X, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface Props {
  onCheckout: () => void;
}

export function CartDrawer({ onCheckout }: Props) {
  const { items, isOpen, closeCart, setQuantity, removeItem, subtotal, count } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-stone-900/40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={closeCart}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-stone-50 shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } ${mounted ? '' : 'transition-none'}`}
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-stone-700" />
            <h2 className="text-lg font-semibold text-stone-800">
              Tu carrito {count > 0 && <span className="text-stone-400">({count})</span>}
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="rounded-full p-1.5 text-stone-500 transition hover:bg-stone-200 hover:text-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-200">
              <ShoppingBag className="h-7 w-7 text-stone-400" />
            </div>
            <p className="text-stone-500">Tu carrito está vacío.</p>
            <button
              onClick={closeCart}
              className="mt-2 rounded-full bg-stone-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-emerald-600"
            >
              Seguir comprando
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 rounded-xl border border-stone-200 bg-white p-3"
                >
                  <img
                    src={item.product.image_url ?? ''}
                    alt={item.product.name}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <h3 className="text-sm font-semibold text-stone-800">
                        {item.product.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-stone-400 transition hover:text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="text-xs text-stone-400">{item.product.category}</span>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2 rounded-full border border-stone-200 px-1">
                        <button
                          onClick={() => setQuantity(item.product.id, item.quantity - 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-stone-600 transition hover:bg-stone-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-5 text-center text-sm font-medium text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => setQuantity(item.product.id, item.quantity + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-stone-600 transition hover:bg-stone-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-stone-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-200 bg-white px-6 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-stone-500">Subtotal</span>
                <span className="text-xl font-bold text-stone-900">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                onClick={onCheckout}
                className="w-full rounded-full bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Finalizar compra
              </button>
              <p className="mt-2 text-center text-xs text-stone-400">
                Envío e impuestos se calculan al pagar.
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
