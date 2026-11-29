import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { editions, WEEKLY_TOPICS } from '@/data/blog';

const LINKEDIN_PAGE_URL = "https://www.linkedin.com/company/108432221/";

const Blog: React.FC = () => {
  return <main className="relative min-h-screen">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 ink-grid opacity-60" />
        <div className="absolute inset-0 ink-grid-lg opacity-50" />
        <div className="aurora-blob h-[36rem] w-[36rem] -top-40 -left-24" />
        <div className="aurora-blob h-[26rem] w-[26rem] top-2/3 -right-28" style={{ animationDelay: '-10s', opacity: 0.3 }} />
      </div>
      <section className="relative overflow-hidden parchment-texture py-16 sm:py-20">
        {/* Technical Blueprint Grid */}
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="blog-grid" width="2" height="2" patternUnits="userSpaceOnUse">
                <path d="M 2 0 L 0 0 0 2" fill="none" stroke="hsl(var(--technical-line))" strokeWidth="0.05" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blog-grid)" />
          </svg>
        </div>

        <div className="container mx-auto px-6 text-left relative z-10 max-w-6xl">
          {/* Back Button */}
          <div className="mb-8">
            <Button variant="outline" onClick={() => window.history.back()} className="font-technical border border-technical-line text-technical-highlight hover:bg-technical-highlight hover:text-primary-foreground px-6 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              [ RETURN TO MAIN ]
            </Button>
          </div>

          {/* Technical Label */}
          <div className="mb-8 relative">
            <div className="font-technical text-sm tracking-wider uppercase text-geometric-secondary mb-4">
              [ NEWSLETTER — DECAHEDRON VENTURES ]
            </div>
            <div className="w-24 h-px bg-technical-line mb-6"></div>
          </div>

          {/* Series Logo / Masthead */}
          <div className="mb-10 flex justify-center">
            <img src="/geometry-of-capital-series-logo.png" alt="Geometry of Capital — the Decahedron Ventures newsletter" className="w-full max-w-2xl h-auto object-contain opacity-95 hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
          </div>

          {/* Newsletter Name & Description */}
          <h1 className="font-display text-4xl md:text-6xl font-black text-foreground mb-6 leading-[0.9] tracking-tight text-center">
            GEOMETRY
            <span className="block text-technical-highlight mt-2">OF CAPITAL</span>
          </h1>
          <p className="font-technical text-sm md:text-base text-geometric-primary leading-relaxed text-center max-w-3xl mx-auto mb-4">
            Investments, capital markets and finance — the geometry behind how capital is structured, allocated and grown.
          </p>
          <p className="font-technical text-xs md:text-sm text-geometric-secondary leading-relaxed text-center max-w-3xl mx-auto mb-12">
            Geometry of Capital is the Decahedron Ventures newsletter: a weekly study of the structures
            underneath capital — how it is formed, how it moves, and how it is put to work. Each weekday
            carries its own topic, and every edition is archived here, week by week.
          </p>

          {/* The Week's Geometry — Weekly Topic Map */}
          <div className="mb-12 border border-technical-line bg-background/30 p-6">
            <h2 className="font-technical text-lg text-technical-highlight mb-2 tracking-wider uppercase">[ THE WEEK'S GEOMETRY ]</h2>
            <div className="font-technical text-xs text-geometric-secondary mb-6">FIVE DAYS — FIVE TOPICS — ONE STRUCTURE, EVERY WEEK</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {WEEKLY_TOPICS.map((item, index) => <div key={item.day} className="border border-technical-line bg-background/50 p-4 hover:bg-technical-highlight/5 transition-colors">
                  <div className="text-technical-highlight text-xs mb-2 font-bold">{String(index + 1).padStart(2, '0')}.{item.day.toUpperCase()}</div>
                  <div className="text-geometric-primary text-sm mb-2 font-bold uppercase tracking-wide">{item.topic}</div>
                  <div className="text-geometric-secondary text-xs leading-relaxed">{item.framing}</div>
                </div>)}
            </div>
          </div>

          {/* Editions Archive */}
          <div className="mb-12 border border-technical-line bg-background/30 p-6">
            <h2 className="font-technical text-lg text-technical-highlight mb-6 tracking-wider uppercase">[ EDITIONS ]</h2>
            {editions.length === 0 ? <div className="text-center py-8">
                <div className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">The first edition is being drawn.</div>
                <p className="font-technical text-sm text-geometric-secondary leading-relaxed max-w-2xl mx-auto mb-8">
                  Editions begin with the newsletter's launch on LinkedIn. When the first edition publishes,
                  it will appear here — and every edition after it, archived week by week.
                </p>
                <a href={LINKEDIN_PAGE_URL} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="font-technical border border-technical-line text-technical-highlight hover:bg-technical-highlight hover:text-primary-foreground px-6 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300">
                    [ FOLLOW DECAHEDRON VENTURES ON LINKEDIN ]
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </div> : <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {editions.map(edition => <Link key={edition.slug} to={`/blog/${edition.slug}`} className="block border border-technical-line bg-background/50 hover:bg-technical-highlight/5 transition-colors group">
                    <img src={edition.cover} alt={edition.title} className="w-full h-auto object-cover" />
                    <div className="p-5">
                      <div className="font-technical text-xs text-technical-highlight mb-2 uppercase tracking-wider">
                        Edition {edition.edition} — {edition.topic} — {edition.date}
                      </div>
                      <div className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-technical-highlight transition-colors">{edition.title}</div>
                      <div className="font-technical text-xs text-geometric-secondary leading-relaxed">{edition.standfirst}</div>
                    </div>
                  </Link>)}
              </div>}
          </div>

          {/* Educational Note */}
          <div className="mb-4 border border-technical-line bg-background/30 p-6">
            <div className="font-technical text-xs text-geometric-secondary leading-relaxed text-center">
              Geometry of Capital is published for education and market discussion. Nothing in this newsletter
              is an offer to sell or a solicitation of an offer to buy any security, and nothing here is a
              promise or guarantee of returns.
            </div>
          </div>

          {/* Technical Coordinates */}
          <div className="mt-12 font-technical text-xs text-geometric-secondary/60 tracking-[0.2em] text-center border-t border-technical-line pt-8">
            <div className="mb-2">GEOMETRY.OF.CAPITAL | NEWSLETTER.ARCHIVE | φ = 1.618</div>
            <div className="text-geometric-secondary/40">DECAHEDRON VENTURES © 2026</div>
          </div>
        </div>
      </section>
    </main>;
};
export default Blog;
