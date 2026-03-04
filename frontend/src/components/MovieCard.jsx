import { Link } from 'react-router-dom'

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="group cursor-pointer block">
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden mb-3">
        <img
          alt={movie.title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
          src={movie.poster}
        />
        <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-primary text-xs font-bold border border-primary/30">
          <span className="material-symbols-outlined text-xs">star</span>
          {movie.rating}
        </div>
      </div>
      <h4 className="font-bold text-base truncate group-hover:text-primary transition-colors">{movie.title}</h4>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">{movie.year} • {movie.genre}</span>
      </div>
    </Link>
  )
}
