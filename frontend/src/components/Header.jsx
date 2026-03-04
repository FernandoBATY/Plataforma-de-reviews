import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="material-symbols-outlined text-primary text-3xl">movie_filter</span>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white uppercase">
              CineReview <span className="text-primary">Pro</span>
            </span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input
                className="w-full bg-slate-200 dark:bg-surface-dark border-none rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary text-sm transition-all"
                placeholder="Search movies, actors, directors..."
                type="text"
              />
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium hover:text-primary transition-colors">
                Genres <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
            </div>
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Favorites</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center justify-center p-2 hover:bg-slate-200 dark:hover:bg-surface-dark rounded-full transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="px-4 py-2 text-sm font-bold bg-primary text-background-dark rounded-lg hover:brightness-110 transition-all">
              Profile
            </button>
            <button className="px-4 py-2 text-sm font-bold bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all">
              Login
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
