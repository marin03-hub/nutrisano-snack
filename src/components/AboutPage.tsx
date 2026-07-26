import { ArrowLeft, Leaf, Heart, Sprout, ShieldCheck, Globe, Users } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface Props {
  onBack: () => void;
}

export function AboutPage({ onBack }: Props) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-stone-50/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-emerald-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a la tienda
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
              <Leaf className="h-4 w-4" />
            </div>
            <span className="font-semibold text-stone-800">Nutrisano Snacks</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-stone-50 to-lime-50">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            <Sprout className="h-3.5 w-3.5" /> Nuestra historia
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-stone-900 md:text-5xl">
            Snacks saludables que priorizan tu bienestar
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
            Somos una empresa dedicada a crear y seleccionar snacks saludables que
            cuidan de ti y del planeta. Creemos que comer bien no tiene por qué ser
            aburrido ni complicado — la naturaleza ya nos da todo lo que necesitamos.
          </p>
        </div>
        <div className="pointer-events-none absolute -right-24 top-10 hidden h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl md:block" />
        <div className="pointer-events-none absolute -left-24 bottom-0 hidden h-72 w-72 rounded-full bg-lime-200/40 blur-3xl md:block" />
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-2xl border border-stone-200 bg-white p-8 md:p-10">
          <h2 className="text-2xl font-bold text-stone-900">Nuestra misión</h2>
          <p className="mt-4 leading-relaxed text-stone-600">
            En Nutrisano Snacks priorizamos el bienestar por encima de todo.
            Seleccionamos frutos secos, semillas y frutas deshidratadas de origen
            natural, sin azúcares añadidos ni aceites refinados, para que cada
            bocado aporte energía limpia y nutrientes reales a tu día a día.
          </p>
          <p className="mt-4 leading-relaxed text-stone-600">
            Queremos demostrar que es posible disfrutar picando algo rico sin
            renunciar a una alimentación equilibrada. Por eso trabajamos con
            productores que respetan el medio ambiente y mantienen los procesos
            lo más naturales posible.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-center text-2xl font-bold text-stone-900">
            Lo que nos define
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Heart,
                title: 'Bienestar primero',
                text: 'Cada producto está pensado para nutrir tu cuerpo y hacerte sentir bien.',
              },
              {
                icon: Leaf,
                title: '100% natural',
                text: 'Sin colorantes, sabores artificiales ni conservantes. Solo ingredientes reales.',
              },
              {
                icon: ShieldCheck,
                title: 'Calidad garantizada',
                text: 'Seleccionamos cada lote con criterios estrictos de frescura y sabor.',
              },
              {
                icon: Globe,
                title: 'Respeto al planeta',
                text: 'Trabajamos con productores sostenibles y empaquetamos de forma responsable.',
              },
              {
                icon: Users,
                title: 'Cerca de ti',
                text: 'Atención cercana y envíos rápidos para que no te falte tu snack favorito.',
              },
              {
                icon: Sprout,
                title: 'Sin azúcares añadidos',
                text: 'El dulzor viene de la propia fruta y el fruto seco, no de azúcares refinados.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex flex-col items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-stone-800">{title}</h3>
                <p className="text-sm leading-relaxed text-stone-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-stone-900">
          Descubre snacks que cuidan de ti
        </h2>
        <p className="mt-3 text-stone-600">
          Explora nuestra selección de frutos secos y snacks naturales.
        </p>
        <button
          onClick={onBack}
          className="mt-6 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
        >
          Ver productos
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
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
    </div>
  );
}
