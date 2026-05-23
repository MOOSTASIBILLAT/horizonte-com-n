// PROYECTO PREPARADO PARA NEXT.JS + VERCEL
//
// Estructura recomendada:
//
// /app/page.jsx
// /app/layout.jsx
// /app/globals.css
// /components/
// /public/
// tailwind.config.js
// postcss.config.js
// next.config.js
// package.json
//
// Dependencias necesarias:
// npm install next react react-dom tailwindcss postcss autoprefixer framer-motion lucide-react
//
// Comandos:
// npm run dev
// npm run build
//
// Despliegue:
// 1. Subir a GitHub
// 2. Importar en Vercel
// 3. Añadir dominio horizonte-comun.es
//
// Este archivo puede usarse como:
// app/page.jsx

export const metadata = {
  title: 'Horizonte Común',
  description: 'Plataforma política moderada y reformista',
}

export default function HorizonteComun() {
  const posts = [
    {
      title: 'Vivienda asequible sin destruir el mercado',
      category: 'Vivienda',
      excerpt:
        'Defendemos más construcción, incentivos fiscales útiles y protección para las familias jóvenes.',
    },
    {
      title: 'Seguridad y convivencia en los barrios',
      category: 'Seguridad',
      excerpt:
        'La seguridad ciudadana no es de izquierdas ni de derechas: es una necesidad básica.',
    },
    {
      title: 'Digitalización del Estado y menos burocracia',
      category: 'Tecnología',
      excerpt:
        'Administraciones más ágiles, transparentes y útiles para ciudadanos y empresas.',
    },
  ]

  const proposals = [
    'Sanidad pública moderna y eficiente',
    'Más vivienda y menos trabas urbanísticas',
    'Tolerancia cero contra la corrupción',
    'Apoyo a autónomos y pymes',
    'Control migratorio con integración real',
    'Educación práctica y digital',
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200 backdrop-blur bg-white/90 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-700 to-emerald-500 flex items-center justify-center shadow-lg">
              <div className="absolute bottom-2 w-7 h-1 bg-white rounded-full"></div>
              <div className="absolute top-3 w-6 h-6 border-2 border-white rounded-full border-b-0"></div>
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight">
                Horizonte Común
              </h1>
              <p className="text-xs text-gray-500 tracking-wide uppercase">
                Centro moderado · Futuro compartido
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#inicio" className="hover:text-sky-700 transition">
              Inicio
            </a>
            <a href="#propuestas" className="hover:text-sky-700 transition">
              Propuestas
            </a>
            <a href="#actualidad" className="hover:text-sky-700 transition">
              Actualidad
            </a>
            <a href="#participa" className="hover:text-sky-700 transition">
              Participa
            </a>
            <a href="#admin" className="hover:text-sky-700 transition">
              Admin
            </a>
          </nav>
        </div>
      </header>

      <section
        id="inicio"
        className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-900 to-emerald-700 text-white"
      >
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,white,transparent_60%)]"></div>

        <div className="max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm mb-6 backdrop-blur">
              Política útil para una nueva generación
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
              España necesita acuerdos,
              <span className="text-emerald-300"> no trincheras.</span>
            </h2>

            <p className="mt-8 text-lg text-slate-200 leading-relaxed max-w-2xl">
              Horizonte Común nace para unir sensibilidad social, seguridad,
              crecimiento económico y reformas modernas. Sin extremismos.
              Sin propaganda vacía.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="px-7 py-4 rounded-2xl bg-white text-slate-900 font-bold shadow-xl hover:scale-105 transition">
                Leer propuestas
              </button>

              <button className="px-7 py-4 rounded-2xl border border-white/30 bg-white/10 backdrop-blur hover:bg-white/20 transition font-semibold">
                Participar
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 p-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-white/10 rounded-2xl p-6">
                  <h3 className="text-4xl font-black">72%</h3>
                  <p className="text-sm mt-2 text-slate-200">
                    ciudadanos cansados de polarización
                  </p>
                </div>

                <div className="bg-white/10 rounded-2xl p-6">
                  <h3 className="text-4xl font-black">+120</h3>
                  <p className="text-sm mt-2 text-slate-200">
                    propuestas en desarrollo
                  </p>
                </div>

                <div className="bg-white/10 rounded-2xl p-6 col-span-2">
                  <p className="uppercase tracking-widest text-xs text-emerald-300 mb-2">
                    Horizonte común
                  </p>
                  <p className="text-xl font-semibold leading-relaxed">
                    “La moderación no es debilidad. Es inteligencia política.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="propuestas" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="text-sky-700 font-bold uppercase tracking-widest text-sm">
              Propuestas
            </span>

            <h3 className="text-5xl font-black mt-4 tracking-tight">
              Reformas modernas con sentido común.
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {proposals.map((proposal, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-700 to-emerald-500 flex items-center justify-center text-white text-xl font-black mb-6">
                  {index + 1}
                </div>

                <h4 className="text-xl font-bold leading-snug">{proposal}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="actualidad" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
            <div>
              <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm">
                Actualidad
              </span>

              <h3 className="text-5xl font-black mt-4 tracking-tight">
                Ideas para una política más útil.
              </h3>
            </div>

            <button className="px-6 py-3 rounded-2xl border border-gray-300 hover:bg-gray-100 transition font-semibold">
              Ver todas las publicaciones
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article
                key={index}
                className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition bg-white"
              >
                <div className="h-52 bg-gradient-to-br from-slate-800 to-sky-700"></div>

                <div className="p-8">
                  <span className="inline-flex px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wide">
                    {post.category}
                  </span>

                  <h4 className="text-2xl font-black mt-5 leading-tight">
                    {post.title}
                  </h4>

                  <p className="mt-4 text-gray-600 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <button className="mt-8 font-bold text-sky-700 hover:text-sky-900 transition">
                    Leer artículo →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-400 uppercase tracking-widest font-bold text-sm">
              Participa
            </span>

            <h3 className="text-5xl font-black mt-4 leading-tight">
              La política no puede seguir siendo un club cerrado.
            </h3>

            <p className="mt-8 text-slate-300 text-lg leading-relaxed">
              Queremos una comunidad abierta a ciudadanos moderados,
              reformistas y cansados del ruido permanente.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 text-gray-900 shadow-2xl">
            <h4 className="text-3xl font-black mb-8">Únete</h4>

            <div className="space-y-5">
              <input
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-sky-600"
                placeholder="Nombre completo"
              />

              <input
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-sky-600"
                placeholder="Correo electrónico"
              />

              <textarea
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 min-h-[140px] outline-none focus:ring-2 focus:ring-sky-600"
                placeholder="¿Qué cambiarías en tu ciudad o en España?"
              />

              <button className="w-full py-4 rounded-2xl bg-slate-900 text-white font-bold hover:opacity-90 transition">
                Enviar propuesta
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="admin" className="py-24 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="text-sky-700 font-bold uppercase tracking-widest text-sm">
              Área administrativa
            </span>

            <h3 className="text-5xl font-black mt-4 tracking-tight">
              Panel de gestión y publicaciones.
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <h4 className="text-2xl font-black mb-8">Login administrativo</h4>

              <div className="space-y-5">
                <input
                  type="email"
                  placeholder="Correo administrador"
                  className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-sky-600"
                />

                <input
                  type="password"
                  placeholder="Contraseña"
                  className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-sky-600"
                />

                <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-700 to-emerald-600 text-white font-bold hover:scale-[1.01] transition">
                  Acceder al panel
                </button>
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl">
              <h4 className="text-2xl font-black mb-8">
                Funciones del administrador
              </h4>

              <div className="space-y-4">
                {[
                  'Crear y editar publicaciones',
                  'Gestionar comunicados oficiales',
                  'Subir imágenes y vídeos',
                  'Programar publicaciones',
                  'Administrar usuarios y permisos',
                  'Moderación de comentarios',
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center font-black text-emerald-300">
                      ✓
                    </div>

                    <p className="font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-8 items-center">
          <div>
            <h4 className="text-2xl font-black">Horizonte Común</h4>
            <p className="text-gray-400 mt-2">
              Política moderada para un futuro compartido.
            </p>
          </div>

          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#">Privacidad</a>
            <a href="#">Programa</a>
            <a href="#">Contacto</a>
            <a href="#">Participa</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
