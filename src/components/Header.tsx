import { ShoppingBag, Leaf } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface Props {
  onNavigateAbout: () => void;
}

export function Header({ onNavigateAbout }: Props) {
  const { count, openCart } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-stone-50/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white">
            <Leaf className="h-5 w-5" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-stone-800">
            Nutrisano Snacks
          </span>
        </div>
        <nav className="hidden gap-8 text-sm font-medium text-stone-600 md:flex">
          <a href="#catalog" className="transition hover:text-emerald-700">Productos</a>
          <button onClick={onNavigateAbout} className="transition hover:text-emerald-700">Nosotros</button>
        </nav>
        <button
          onClick={openCart}
          className="relative flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-stone-700"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="hidden sm:inline">Carrito</span>
          {count > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-xs font-bold text-white">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
