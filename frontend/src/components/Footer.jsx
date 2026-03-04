export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/5 bg-slate-100 dark:bg-surface-dark py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-3xl">movie_filter</span>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white uppercase">
                CineReview <span className="text-primary">Pro</span>
              </span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed mb-6">
              The world's most advanced movie discovery platform powered by movie lovers and high-performance engineering.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-primary hover:text-background-dark transition-all" href="#">
                <span className="material-symbols-outlined text-sm">code</span>
              </a>
              <a className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-primary hover:text-background-dark transition-all" href="#">
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
              <a className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-primary hover:text-background-dark transition-all" href="#">
                <span className="material-symbols-outlined text-sm">photo_camera</span>
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-bold uppercase tracking-widest mb-6">Resources</h5>
            <ul className="space-y-4">
              <li><a className="text-slate-400 hover:text-primary transition-colors text-sm" href="#">API Documentation (Swagger)</a></li>
              <li><a className="text-slate-400 hover:text-primary transition-colors text-sm" href="#">Release Notes</a></li>
              <li><a className="text-slate-400 hover:text-primary transition-colors text-sm" href="#">Community Guidelines</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-bold uppercase tracking-widest mb-6">Company</h5>
            <ul className="space-y-4">
              <li><a className="text-slate-400 hover:text-primary transition-colors text-sm" href="#">About Us</a></li>
              <li><a className="text-slate-400 hover:text-primary transition-colors text-sm" href="#">Privacy Policy</a></li>
              <li><a className="text-slate-400 hover:text-primary transition-colors text-sm" href="#">Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
          © 2024 CineReview Pro. All rights reserved. Built with passion for cinema.
        </div>
      </div>
    </footer>
  )
}
