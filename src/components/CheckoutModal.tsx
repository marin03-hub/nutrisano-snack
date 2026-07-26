import { useState, type FormEvent } from 'react';
import { Loader2, CheckCircle2, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { supabase } from '@/lib/supabase';
import type { OrderPayload } from '@/lib/types';

interface Props {
  onClose: () => void;
}

export function CheckoutModal({ onClose }: Props) {
  const { items, subtotal, clear } = useCart();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const payload: OrderPayload = {
      customer_name: name,
      customer_email: email,
      shipping_address: address,
      items: items.map((i) => ({
        product_id: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      })),
      total: subtotal,
    };

    const { error: insertError } = await supabase.from('orders').insert(payload);

    if (insertError) {
      setError('Algo salió mal al realizar tu pedido. Inténtalo de nuevo.');
      setSubmitting(false);
      return;
    }

    setSuccess(true);
    setSubmitting(false);
    clear();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-stone-800">
            {success ? 'Pedido confirmado' : 'Finalizar compra'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-stone-500 transition hover:bg-stone-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {success ? (
          <div className="flex flex-col items-center gap-4 px-6 py-10 text-center">
            <CheckCircle2 className="h-14 w-14 text-emerald-500" />
            <h3 className="text-xl font-semibold text-stone-800">¡Gracias, {name}!</h3>
            <p className="max-w-sm text-sm text-stone-500">
              Hemos recibido tu pedido. Te enviaremos un correo de confirmación a {email}.
            </p>
            <button
              onClick={onClose}
              className="mt-2 rounded-full bg-stone-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-600"
            >
              Listo
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700">
                Nombre completo
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="María García"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700">
                Correo electrónico
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="maria@ejemplo.com"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700">
                Dirección de envío
              </label>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="Calle Arce 123, Ciudad, CP"
              />
            </div>

            <div className="flex items-center justify-between border-t border-stone-200 pt-4">
              <span className="text-stone-500">Total</span>
              <span className="text-xl font-bold text-stone-900">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            {error && (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || items.length === 0}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? 'Procesando pedido…' : 'Realizar pedido'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
