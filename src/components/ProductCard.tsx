import { useState } from 'react';
import { Loader2, Plus } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';

const categoryColors: Record<string, string> = {
  Natural: 'bg-emerald-100 text-emerald-800',
  Vegano: 'bg-lime-100 text-lime-800',
  'Rico en Proteína': 'bg-amber-100 text-amber-800',
  'Rico en Fibra': 'bg-sky-100 text-sky-800',
  'Rico en Omega-3': 'bg-teal-100 text-teal-800',
  'Sin Azúcar Añadido': 'bg-rose-100 text-rose-800',
};

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAdd = () => {
    setAdding(true);
    addItem(product);
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:shadow-lg hover:shadow-stone-200/60">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={product.image_url ?? ''}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.tag && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${
              categoryColors[product.tag] ?? 'bg-stone-100 text-stone-700'
            }`}
          >
            {product.tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight text-stone-800">{product.name}</h3>
          <span className="shrink-0 text-lg font-bold text-stone-900">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="mb-3 text-sm leading-relaxed text-stone-500">
          {product.description}
        </p>
        <div className="mb-4 flex gap-4 text-xs font-medium text-stone-400">
          <span>{product.calories} kcal</span>
          <span>{product.protein}g proteína</span>
        </div>
        <button
          onClick={handleAdd}
          disabled={adding}
          className="mt-auto flex items-center justify-center gap-1.5 rounded-full bg-stone-900 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-600 disabled:opacity-70"
        >
          {adding ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Plus className="h-4 w-4" /> Añadir al carrito
            </>
          )}
        </button>
      </div>
    </div>
  );
}
