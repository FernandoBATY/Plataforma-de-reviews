import { useState } from 'react'
import { Link } from 'react-router-dom'
import { movieDetail } from '../data/mockData'

function StarRating({ count, max = 5 }) {
  return (
    <div className="flex text-primary">
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={`material-symbols-outlined${i >= count ? ' text-slate-600' : ''}`}
        >
          star
        </span>
      ))}
    </div>
  )
}

export default function MovieDetailPage() {
  const movie = movieDetail
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [reviewRating, setReviewRating] = useState(4)
  const [reviewText, setReviewText] = useState('')

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen"
      style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-primary/20 bg-[#231d0f]/80 backdrop-blur-md px-6 md:px-20 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-3 text-primary">
              <span className="material-symbols-outlined text-3xl">movie</span>
              <h2 className="text-xl font-bold tracking-tight">CineReview Pro</h2>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-slate-300 hover:text-primary transition-colors text-sm font-medium">Movies</Link>
              <a href="#" className="text-slate-300 hover:text-primary transition-colors text-sm font-medium">TV Shows</a>
              <a href="#" className="text-slate-300 hover:text-primary transition-colors text-sm font-medium">Actors</a>
            </nav>
          </div>
          <div className="flex flex-1 justify-end items-center gap-6">
            <div className="relative hidden sm:block w-full max-w-xs">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
              <input
                className="w-full bg-primary/10 border-none rounded-lg py-2 pl-10 pr-4 text-sm text-slate-100 placeholder:text-slate-400 focus:ring-1 focus:ring-primary"
                placeholder="Search movies..."
                type="text"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <div className="h-10 w-10 rounded-full border-2 border-primary/30 bg-slate-700 overflow-hidden flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-400">person</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative w-full h-[500px] overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover blur-sm brightness-50"
              alt="Movie backdrop"
              src={movie.backdrop}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#231d0f] via-[#231d0f]/40 to-transparent" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-20 h-full flex items-end pb-12">
            <div className="flex flex-col md:flex-row gap-8 items-end w-full">
              <div className="hidden md:block w-64 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border-4 border-[#231d0f]/50">
                <img className="w-full h-full object-cover" alt={movie.title + ' poster'} src={movie.poster} />
              </div>
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 bg-primary text-background-dark text-xs font-bold rounded-full uppercase tracking-wider">
                    {movie.genre}
                  </span>
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-slate-100 text-xs font-bold rounded-full uppercase tracking-wider">
                    4K Ultra HD
                  </span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">{movie.title}</h1>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-300 text-lg">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">calendar_today</span> {movie.year}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">person</span> {movie.director}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">schedule</span> {movie.duration}
                  </span>
                </div>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-background-dark font-bold py-3 px-8 rounded-lg transition-all">
                  <span className="material-symbols-outlined">play_arrow</span> Watch Trailer
                </button>
                <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-lg backdrop-blur-md transition-all">
                  <span className="material-symbols-outlined">favorite</span> Favorite
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-6 md:px-20 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center">
                <p className="text-slate-400 text-sm font-medium mb-1">Avg Rating</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl font-bold text-primary">{movie.avgRating}</span>
                  <span className="text-slate-500 text-lg">/5</span>
                </div>
              </div>
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center">
                <p className="text-slate-400 text-sm font-medium mb-1">Total Reviews</p>
                <p className="text-3xl font-bold text-slate-100">{movie.totalReviews}</p>
              </div>
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 text-center">
                <p className="text-slate-400 text-sm font-medium mb-1">Views</p>
                <p className="text-3xl font-bold text-slate-100">{movie.views}</p>
              </div>
            </div>

            {/* Synopsis */}
            <section>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded-full inline-block" /> Synopsis
              </h3>
              <p className="text-slate-400 leading-relaxed text-lg">{movie.synopsis}</p>
            </section>

            {/* Reviews Section */}
            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary rounded-full inline-block" /> User Reviews
                </h3>
                <button
                  onClick={() => setShowReviewModal(true)}
                  className="bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-all"
                >
                  <span className="material-symbols-outlined">edit</span> Write a Review
                </button>
              </div>

              <div className="space-y-6">
                {movie.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-primary/5 border border-primary/10 rounded-xl p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          className="w-10 h-10 rounded-full object-cover"
                          alt={review.author}
                          src={review.avatar}
                        />
                        <div>
                          <p className="font-bold text-slate-100">{review.author}</p>
                          <p className="text-xs text-slate-500">{review.date}</p>
                        </div>
                      </div>
                      <StarRating count={review.rating} />
                    </div>
                    <p className="text-slate-300">{review.text}</p>
                    <div className="flex items-center gap-4 pt-2">
                      <button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors text-sm">
                        <span className="material-symbols-outlined text-lg">thumb_up</span>
                        {review.likes}
                      </button>
                      <button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors text-sm">
                        <span className="material-symbols-outlined text-lg">chat_bubble</span>
                        {review.comments}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Recommendations */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="w-1 h-5 bg-primary rounded-full inline-block" /> You might also like
              </h3>
              <div className="space-y-6">
                {movie.recommendations.map((rec) => (
                  <Link
                    key={rec.id}
                    to={`/movie/${rec.id}`}
                    className="group flex gap-4 cursor-pointer"
                  >
                    <div className="w-20 h-28 rounded-lg overflow-hidden flex-shrink-0 shadow-lg group-hover:ring-2 ring-primary transition-all">
                      <img className="w-full h-full object-cover" alt={rec.title} src={rec.poster} />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h4 className="font-bold text-slate-100 group-hover:text-primary transition-colors">
                        {rec.title}
                      </h4>
                      <p className="text-sm text-slate-500">{rec.info}</p>
                      <div className="flex items-center gap-1 text-primary mt-1">
                        <span className="material-symbols-outlined text-sm">star</span>
                        <span className="text-xs font-bold">{rec.rating}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Top Cast */}
            <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
              <h3 className="text-lg font-bold mb-4">Top Cast</h3>
              <div className="flex flex-col gap-4">
                {movie.cast.map((member) => (
                  <div key={member.name} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden">
                      <img className="w-full h-full object-cover" alt={member.name} src={member.photo} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-100">{member.name}</p>
                      <p className="text-xs text-slate-500">as {member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#231d0f] border-t border-primary/10 py-12 px-6 md:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <Link to="/" className="flex items-center gap-3 text-primary/50 grayscale hover:grayscale-0 transition-all cursor-pointer">
            <span className="material-symbols-outlined text-3xl">movie</span>
            <h2 className="text-xl font-bold tracking-tight">CineReview Pro</h2>
          </Link>
          <div className="flex gap-8 text-slate-500 text-sm">
            <a className="hover:text-primary" href="#">Terms</a>
            <a className="hover:text-primary" href="#">Privacy</a>
            <a className="hover:text-primary" href="#">Help</a>
            <a className="hover:text-primary" href="#">API</a>
          </div>
          <p className="text-slate-600 text-sm">© 2024 CineReview Pro. All rights reserved.</p>
        </div>
      </footer>

      {/* Write Review Modal */}
      {showReviewModal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-background-dark/80 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setShowReviewModal(false)}
        >
          <div className="bg-[#231d0f] border border-primary/20 w-full max-w-lg rounded-2xl p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">Write a Review</h3>
              <button
                className="text-slate-400 hover:text-white transition-colors"
                onClick={() => setShowReviewModal(false)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium text-slate-400 mb-2">Rating</p>
                <div className="flex gap-2 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      onClick={() => setReviewRating(i + 1)}
                      className={`material-symbols-outlined cursor-pointer transition-colors hover:text-primary ${
                        i >= reviewRating ? 'text-slate-600' : 'text-primary'
                      }`}
                    >
                      star
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Your Review</label>
                <textarea
                  className="w-full bg-primary/5 border border-primary/20 rounded-xl p-4 text-slate-100 placeholder:text-slate-500 focus:ring-1 focus:ring-primary min-h-[120px] resize-none"
                  placeholder="Share your thoughts about the movie..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                />
              </div>
              <button
                onClick={() => setShowReviewModal(false)}
                className="w-full bg-primary text-background-dark font-bold py-3 rounded-xl hover:bg-primary/90 transition-all"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
