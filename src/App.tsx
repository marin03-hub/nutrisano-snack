import { useEffect, useMemo, useState } from 'react';
import { Leaf, Sprout } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Product } from '@/lib/types';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { AboutPage } from '@/components/AboutPage';

type View = 'store' | 'about';

const categories = ['Todos', 'Nueces', 'Frutos Secos', 'Semillas', 'Mezclas'];

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [view, setView] = useState<View>('store');

  useEffect(() => {
    const load = async () => {
      const { data, error: fetchError } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: true });

      if (fetchError) {
        setError('No se pudieron cargar los productos en este momento.');
        setLoading(false);
        return;
      }
      setProducts((data ?? []) as Product[]);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = useMemo(
    () =>
      activeCategory === 'Todos'
        ? products
        : products.filter((p) => p.category === activeCategory),
    [products, activeCategory]
  );

  return (
    <CartProvider>
      {view === 'about' ? (
        <AboutPage onBack={() => setView('store')} />
      ) : (
      <div className="min-h-screen bg-stone-50 text-stone-800">
        <Header onNavigateAbout={() => setView('about')} />

        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-stone-50 to-lime-50">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <div className="max-w-2xl">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                <Sprout className="h-3.5 w-3.5" /> 100% ingredientes naturales
              </span>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-stone-900 md:text-6xl">
                Frutos secos y snacks que cuidan de ti.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600">
                En Nutrisano Snacks seleccionamos nueces, frutos secos y semillas
                de la mejor calidad. Sin azúcares añadidos, sin aceites raros — solo
                lo bueno que la naturaleza te ofrece.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#catalog"
                  className="rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
                >
                  Ver productos
                </a>
                <button
                  onClick={() => setView('about')}
                  className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-900"
                >
                  Nuestra historia
                </button>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-24 top-10 hidden h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl md:block" />
          <div className="pointer-events-none absolute -left-24 bottom-0 hidden h-72 w-72 rounded-full bg-lime-200/40 blur-3xl md:block" />
        </section>

        {/* Catalog */}
        <section id="catalog" className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-stone-900">Nuestros productos</h2>
              <p className="mt-1 text-sm text-stone-500">
                {filtered.length} productos disponibles
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    activeCategory === cat
                      ? 'bg-stone-900 text-white'
                      : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-80 animate-pulse rounded-2xl border border-stone-200 bg-stone-100"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl bg-rose-50 px-4 py-6 text-center text-rose-600">
              {error}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="border-t border-stone-200 bg-stone-50">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
                <Leaf className="h-4 w-4" />
              </div>
              <span className="font-semibold text-stone-800">Nutrisano Snacks</span>
            </div>
            <p className="text-sm text-stone-400">
              © {new Date().getFullYear()} Nutrisano Snacks. Picar sano, vivir mejor.
            </p>
          </div>
        </footer>

        <CartDrawer onCheckout={() => setCheckoutOpen(true)} />
        {checkoutOpen && <CheckoutModal onClose={() => setCheckoutOpen(false)} />}
      </div>
      )}
    </CartProvider>
  );
}

export default App;
