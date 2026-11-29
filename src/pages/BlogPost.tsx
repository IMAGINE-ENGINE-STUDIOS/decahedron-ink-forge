import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getEditionBySlug } from '@/data/blog';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const edition = slug ? getEditionBySlug(slug) : undefined;

  return <main className="relative min-h-screen">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 ink-grid opacity-60" />
        <div className="absolute inset-0 ink-grid-lg opacity-50" />
        <div className="aurora-blob h-[36rem] w-[36rem] -top-40 -left-24" />
        <div className="aurora-blob h-[26rem] w-[26rem] top-2/3 -right-28" style={{ animationDelay: '-10s', opacity: 0.3 }} />
      </div>
      <section className="relative overflow-hidden parchment-texture py-16 sm:py-20">
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="blogpost-grid" width="2" height="2" patternUnits="userSpaceOnUse">
                <path d="M 2 0 L 0 0 0 2" fill="none" stroke="hsl(var(--technical-line))" strokeWidth="0.05" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blogpost-grid)" />
          </svg>
        </div>

        <div className="container mx-auto px-6 text-left relative z-10 max-w-4xl">
          <div className="mb-8">
            <Link to="/blog">
              <Button variant="outline" className="font-technical border border-technical-line text-technical-highlight hover:bg-technical-highlight hover:text-primary-foreground px-6 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                [ ALL EDITIONS ]
              </Button>
            </Link>
          </div>

          {edition ? <>
              <div className="font-technical text-sm tracking-wider uppercase text-geometric-secondary mb-4">
                [ GEOMETRY OF CAPITAL — EDITION {edition.edition} ]
              </div>
              <div className="w-24 h-px bg-technical-line mb-8"></div>

              <img src={edition.cover} alt={edition.title} className="w-full h-auto object-cover border border-technical-line mb-10" />

              <h1 className="font-display text-3xl md:text-5xl font-black text-foreground mb-6 leading-[0.95] tracking-tight">
                {edition.title}
              </h1>

              <div className="font-technical text-sm text-geometric-secondary mb-8 border border-technical-line bg-background/50 backdrop-blur-sm px-6 py-4 rounded-sm">
                <div className="uppercase tracking-wider">{edition.topic} — {edition.date}</div>
              </div>

              <p className="font-technical text-base text-geometric-primary leading-relaxed mb-8">
                {edition.standfirst}
              </p>

              <div className="border border-technical-line bg-background/30 p-6 mb-10">
                {edition.body.map((paragraph, i) => <p key={i} className="font-technical text-sm text-geometric-primary leading-relaxed mb-4 last:mb-0">
                    {paragraph}
                  </p>)}
              </div>

              {edition.sources.length > 0 && <div className="border border-technical-line bg-background/30 p-6 mb-10">
                  <h2 className="font-technical text-lg text-technical-highlight mb-4 tracking-wider uppercase">[ SOURCES ]</h2>
                  <ul className="space-y-2">
                    {edition.sources.map(source => <li key={source.url} className="font-technical text-xs">
                        <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-geometric-primary hover:text-technical-highlight transition-colors underline underline-offset-4">
                          {source.label}
                        </a>
                      </li>)}
                  </ul>
                </div>}

              {edition.linkedinUrl && <div className="text-center mb-10">
                  <a href={edition.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="font-technical border border-technical-line text-technical-highlight hover:bg-technical-highlight hover:text-primary-foreground px-6 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300">
                      [ READ THIS EDITION ON LINKEDIN ]
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </div>}

              <div className="border border-technical-line bg-background/30 p-6">
                <div className="font-technical text-xs text-geometric-secondary leading-relaxed text-center">
                  Geometry of Capital is published for education and market discussion. Nothing in this edition
                  is an offer to sell or a solicitation of an offer to buy any security, and nothing here is a
                  promise or guarantee of returns.
                </div>
              </div>
            </> : <div className="text-center py-16">
              <div className="font-technical text-sm tracking-wider uppercase text-geometric-secondary mb-4">
                [ EDITION NOT FOUND ]
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-black text-foreground mb-6 leading-[0.95] tracking-tight">
                This edition has not been published.
              </h1>
              <p className="font-technical text-sm text-geometric-secondary leading-relaxed max-w-2xl mx-auto mb-8">
                Editions of Geometry of Capital begin with the newsletter's launch on LinkedIn.
                When an edition publishes, it is archived here, week by week.
              </p>
              <Link to="/blog">
                <Button variant="outline" className="font-technical border border-technical-line text-technical-highlight hover:bg-technical-highlight hover:text-primary-foreground px-6 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-300">
                  [ RETURN TO THE ARCHIVE ]
                </Button>
              </Link>
            </div>}

          <div className="mt-12 font-technical text-xs text-geometric-secondary/60 tracking-[0.2em] text-center border-t border-technical-line pt-8">
            <div className="mb-2">GEOMETRY.OF.CAPITAL | NEWSLETTER.ARCHIVE | φ = 1.618</div>
            <div className="text-geometric-secondary/40">DECAHEDRON VENTURES © 2026</div>
          </div>
        </div>
      </section>
    </main>;
};
export default BlogPost;
