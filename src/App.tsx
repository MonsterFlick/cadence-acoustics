import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AudioLines, Sparkles, Volume2, Waves } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const LEFT_NODES = [
  'Quarter-sawn white oak slats',
  'Recycled merino acoustic felt',
  'Zero-VOC mineral timber oil',
  'Concealed brass rail mounts',
];

const RIGHT_NODES = [
  'NRC 0.92 absorption rating',
  'Custom hall reverberation tuning',
  '240Hz â€“ 4kHz mid-range clarity',
  '40+ listening rooms built',
];

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    (window as unknown as { __LENIS__?: typeof lenis }).__LENIS__ = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.to('.c-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.25 },
      });

      gsap.from('.c-hero-line', {
        yPercent: 110,
        opacity: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      gsap.from('.c-hero-fade', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.22,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.to('.c-horizon-img', {
        scale: 1.06,
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: '.c-hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      gsap.fromTo(
        '.c-node-pill',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.c-radial', start: 'top 88%', once: true },
        }
      );

      gsap.utils.toArray<HTMLElement>('.c-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#F0E4CE] text-[#083EA8]">
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] pointer-events-none">
        <div className="c-progress h-full w-full origin-left scale-x-0 bg-[#083EA8]" />
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-40 px-6 sm:px-10 py-5">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between text-[#F0E4CE]">
          <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <Waves className="w-4 h-4" />
            <span>Cadence</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-xs text-[#F0E4CE]/85">
            <a href="#architecture" className="hover:text-white transition-colors">Timber Panels</a>
            <a href="#philosophy" className="hover:text-white transition-colors">Acoustics</a>
            <a href="#studio" className="hover:text-white transition-colors">Showrooms</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#architecture"
              className="border border-[#F0E4CE]/40 px-4 py-2 text-[11px] font-medium hover:bg-[#F0E4CE] hover:text-[#083EA8] transition-colors"
            >
              Samples
            </a>
            <a
              href="#studio"
              className="bg-[#F0E4CE] px-4 py-2 text-[11px] font-semibold text-[#083EA8] hover:bg-white transition-colors"
            >
              Consult
            </a>
          </div>
        </div>
      </header>

      {/* ULTRAMARINE + SAND STIPPLED RIPPLE HERO */}
      <section id="top" className="c-hero relative overflow-hidden bg-[#083EA8] pt-28 text-center">
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-[#F0E4CE]">
          <h1 className="font-serif text-[clamp(3.2rem,6.8vw,5.6rem)] leading-[0.95] tracking-[-0.02em]">
            <span className="reveal-mask">
              <span className="c-hero-line block">Sculpted timber for</span>
            </span>
            <span className="reveal-mask">
              <span className="c-hero-line block italic">effortless quiet</span>
            </span>
          </h1>
          <p className="c-hero-fade mx-auto mt-4 max-w-md text-xs sm:text-sm text-[#F0E4CE]/80 leading-relaxed">
            Architectural acoustic paneling and concert-grade listening rooms crafted from Nordic oak and merino wool.
          </p>
          <div className="c-hero-fade mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#architecture"
              className="bg-[#083EA8] border border-[#F0E4CE]/40 px-6 py-2.5 text-xs font-medium text-[#F0E4CE] hover:bg-[#F0E4CE] hover:text-[#083EA8] transition-colors"
            >
              Explore Panels
            </a>
            <a
              href="#studio"
              className="bg-[#F0E4CE] px-6 py-2.5 text-xs font-semibold text-[#083EA8] hover:bg-white transition-colors"
            >
              Request Sample Box
            </a>
          </div>
        </div>

        {/* Full-bleed stippled concentric horizon */}
        <div className="relative mt-8 sm:mt-4 w-full overflow-hidden">
          <img
            src="./images/ripple-horizon.jpg"
            alt="Concentric blue stippled sound ripple rings across a warm parchment horizon"
            className="c-horizon-img w-full aspect-[16/8.2] object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F0E4CE] to-transparent" />
        </div>
      </section>

      {/* PARTNER STRIP */}
      <div className="bg-[#F0E4CE] py-10 px-6 border-b border-[#083EA8]/12">
        <div className="mx-auto max-w-4xl flex flex-wrap items-center justify-center gap-x-10 gap-y-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#083EA8]/75">
          <span>Oslo Hall</span>
          <span>Studio Bauer</span>
          <span>Klangwerk</span>
          <span>Verve Vinyl</span>
          <span>Nordisk</span>
        </div>
      </div>

      {/* RADIAL NODE SPEC DIAGRAM */}
      <section id="architecture" className="c-radial bg-[#F0E4CE] py-24 sm:py-28 px-6">
        <div className="mx-auto max-w-[1220px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Callout Pills */}
          <div className="lg:col-span-4 space-y-5 flex flex-col items-start lg:items-end">
            {LEFT_NODES.map((text, i) => (
              <div
                key={text}
                className="c-node-pill inline-flex items-center gap-2 rounded-full bg-[#083EA8] px-4 py-2 text-xs font-medium text-[#F0E4CE] shadow-md"
                style={{ marginRight: i % 2 === 1 ? '1.5rem' : '0' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F0E4CE]" />
                <span>{text}</span>
              </div>
            ))}
          </div>

          {/* Center Acoustic Card */}
          <div className="lg:col-span-4 c-reveal">
            <div className="rounded-xl bg-[#083EA8] text-[#F0E4CE] p-6 shadow-[0_24px_70px_rgba(8,62,168,0.28)] border border-[#083EA8]">
              <div className="flex items-center justify-between border-b border-[#F0E4CE]/20 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#F0E4CE] text-[#083EA8]">
                    <AudioLines className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Cadence S-04</p>
                    <p className="font-mono text-[9px] uppercase text-[#F0E4CE]/65">Oak Diffuser Spec</p>
                  </div>
                </div>
                <Volume2 className="w-4 h-4 text-[#F0E4CE]/70" />
              </div>

              <div className="mt-5 space-y-3 text-xs">
                <div className="rounded bg-[#F0E4CE]/12 px-3.5 py-2.5">
                  <span className="font-mono text-[10px] uppercase text-[#F0E4CE]/65">Decay Target</span>
                  <p className="font-semibold mt-0.5">0.42s RT60 in 60mÂ² listening room</p>
                </div>
                <div className="rounded bg-[#F0E4CE] text-[#083EA8] px-3.5 py-3 space-y-1">
                  <p className="font-mono text-[10px] uppercase font-semibold">Absorption Profile</p>
                  <p>250 Hz Â· 0.68 NRC</p>
                  <p>1,000 Hz Â· 0.94 NRC</p>
                  <p>4,000 Hz Â· 0.89 NRC</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Callout Pills */}
          <div className="lg:col-span-4 space-y-5 flex flex-col items-start">
            {RIGHT_NODES.map((text, i) => (
              <div
                key={text}
                className="c-node-pill inline-flex items-center gap-2 rounded-full bg-[#083EA8] px-4 py-2 text-xs font-medium text-[#F0E4CE] shadow-md"
                style={{ marginLeft: i % 2 === 1 ? '1.5rem' : '0' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F0E4CE]" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL PHILOSOPHY */}
      <section id="philosophy" className="bg-[#F0E4CE] pb-24 px-6 text-center">
        <div className="mx-auto max-w-3xl c-reveal">
          <Sparkles className="w-5 h-5 mx-auto text-[#083EA8] mb-5" />
          <h2 className="font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.02em] text-[#083EA8]">
            Shaping calmer rooms with <span className="italic">honest resonance</span>
          </h2>
          <p className="mt-4 text-sm text-[#083EA8]/75 max-w-md mx-auto leading-relaxed">
            Every wall slat is milled to order in Copenhagen so speech, strings, and silence all land with warmth.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="studio" className="bg-[#083EA8] text-[#F0E4CE] py-16 px-6">
        <div className="mx-auto max-w-[1340px] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="font-serif text-[clamp(3.4rem,10vw,8rem)] leading-[0.82] tracking-[-0.02em]">
            Cadence<span className="text-[#F0E4CE]/45">.</span>
          </div>
          <div className="flex flex-col sm:items-end gap-2">
            <a
              href="https://sowebuild.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0E4CE]/85 hover:text-white transition-colors"
            >
              <img src="./brand/sowebuild-symbol.svg" alt="SoWeBuild" className="h-3.5 w-3.5" />
              <span>Crafted by sowebuild.in</span>
            </a>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0E4CE]/60">
              Â© 2027 Cadence Acoustics Copenhagen
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
