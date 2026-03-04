import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import MovieCard from '../components/MovieCard'
import { featuredMovie, trendingMovies, movieGrid } from '../data/mockData'

const GENRES = ['Action', 'Sci-Fi', 'Drama', 'Horror', 'Comedy']
const YEARS = ['2024', '2023', '2022', 'Older']

export default function HomePage() {
  const [activeGenre, setActiveGenre] = useState('Action')
  const [activePage, setActivePage] = useState(1)

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased min-h-screen">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Hero Section */}
        <section className="relative w-full h-[500px] rounded-2xl overflow-hidden mb-12 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 via-transparent to-transparent z-10" />
          <img
            alt="Featured Movie Backdrop"
            className="w-full h-full object-cover"
            src={featuredMovie.backdrop}
          />
          <div className="absolute bottom-0 left-0 z-20 p-8 md:p-12 w-full md:w-2/3">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-1 bg-primary text-background-dark text-xs font-black rounded uppercase">
                Featured
              </span>
              <div className="flex items-center text-primary">
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="text-sm font-bold ml-1 text-white">{featuredMovie.rating}/5</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tighter">
              {featuredMovie.title}
            </h1>
            <p className="text-slate-300 text-lg mb-8 max-w-xl leading-relaxed">
              {featuredMovie.synopsis}
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 px-8 py-4 bg-primary text-background-dark font-bold rounded-xl hover:scale-105 transition-transform">
                <span className="material-symbols-outlined">play_arrow</span> Watch Trailer
              </button>
              <button className="flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all">
                <span className="material-symbols-outlined">bookmark_add</span> Add to Favorites
              </button>
            </div>
          </div>
        </section>

        {/* Top 10 Trending */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">trending_up</span>
              <h2 className="text-2xl font-bold tracking-tight">Top 10 Trending</h2>
            </div>
            <button className="text-primary text-sm font-bold hover:underline">View All</button>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar snap-x pt-6">
            {trendingMovies.map((movie, index) => (
              <Link
                key={movie.id}
                to={`/movie/${movie.id}`}
                className="flex-none w-48 group cursor-pointer snap-start relative"
              >
                <div className="absolute -top-4 -left-4 z-10 text-7xl font-black italic text-primary/80 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
                  {index + 1}
                </div>
                <div className="aspect-[2/3] rounded-xl overflow-hidden mb-3">
                  <img
                    alt={`Rank ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={movie.poster}
                  />
                </div>
                <h3 className="font-bold text-sm truncate">{movie.title}</h3>
                <p className="text-xs text-slate-400">{movie.genre} • {movie.year}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Main Content: Filters + Grid */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 space-y-8 flex-shrink-0">
            <div className="p-6 bg-slate-100 dark:bg-surface-dark rounded-2xl border border-white/5">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">filter_list</span> Filters
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500 mb-3 tracking-widest">Genre</p>
                  <div className="flex flex-wrap gap-2">
                    {GENRES.map((g) => (
                      <button
                        key={g}
                        onClick={() => setActiveGenre(g)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                          activeGenre === g
                            ? 'bg-primary text-background-dark'
                            : 'bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase text-slate-500 mb-3 tracking-widest">Minimum Rating</p>
                  <div className="space-y-2">
                    {['4+ Stars', '3+ Stars'].map((label) => (
                      <label key={label} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          className="text-primary focus:ring-primary bg-transparent border-white/20"
                          name="rating"
                          type="radio"
                        />
                        <span className="text-sm group-hover:text-primary transition-colors">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase text-slate-500 mb-3 tracking-widest">Release Year</p>
                  <select className="w-full bg-white/5 border-white/10 rounded-lg text-sm focus:ring-primary">
                    {YEARS.map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </aside>

          {/* Movie Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-6">
              {movieGrid.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  onClick={() => setActivePage(page)}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold transition-colors ${
                    activePage === page
                      ? 'bg-primary text-background-dark'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
