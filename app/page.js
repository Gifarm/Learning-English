"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const circleRef = useRef(null);

  // Mengganti script vanilla JS untuk animasi Progress Ring
  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;

    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;

    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = circumference;

    const timer = setTimeout(() => {
      const offset = circumference - (80 / 100) * circumference;
      circle.style.strokeDashoffset = offset;
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Top App Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface/60 dark:bg-surface-dim/60 backdrop-blur-md shadow-sm">
        <div className="flex justify-between items-center px-margin-mobile h-16 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">menu</span>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary">
              LingoLevel
            </h1>
          </div>
          <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary-container">
            <Image
              alt="User Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyqH9Ru0dGrZoAVMQflhHqIbMV3aaK5nSQ-vNpqWcH2MWYgTOtxIc8SY6ZAWjzjTf47XORzJ0xMEgpW8W4F540NOaslxaGX2TRg97vakHY-fFml6dPoYKdp9j0757fB2GUq6Bvk1EsSkbstNe59Az1PvhGznMZ9CHh0QHfS8BDC5U1Fcqp5tCkDomoxfo6MwRmXJGqFVle5a2uELvTQWKN2Vy50yBOKMj7He76QaeVi8YykUfLcu4oaI0dZN4AoLMHO8Ug8Ye0TmE"
              width={40}
              height={40}
            />
          </div>
        </div>
      </header>

      <main className="pt-20 px-margin-mobile max-w-2xl mx-auto space-y-lg">
        {/* Daily Progress Ring Section */}
        <section className="glass-panel p-lg rounded-xl shadow-[0px_10px_25px_rgba(0,0,0,0.04)] flex items-center justify-between">
          <div className="space-y-xs">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
              Target Harian
            </h2>
            <p className="text-on-surface-variant text-body-sm">
              Lanjutkan rentetan 15 hari Anda!
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-3 py-1 bg-primary-container/20 text-primary rounded-full font-label-bold text-label-md">
                800 / 1000 XP
              </span>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <svg className="w-24 h-24">
              <circle
                className="text-surface-container-highest"
                cx="48"
                cy="48"
                fill="transparent"
                r="40"
                stroke="currentColor"
                strokeWidth="8"
              />
              <circle
                ref={circleRef}
                className="text-primary progress-ring__circle"
                cx="48"
                cy="48"
                fill="transparent"
                r="40"
                stroke="currentColor"
                strokeDasharray="251.2"
                strokeDashoffset="50.24"
                strokeLinecap="round"
                strokeWidth="8"
              />
            </svg>
            <span className="absolute font-headline-lg-mobile text-headline-lg-mobile text-primary">
              80%
            </span>
          </div>
        </section>

        {/* Quick Practice (Bento Style) */}
        <section className="space-y-md">
          <h3 className="font-label-bold text-label-bold text-tertiary uppercase tracking-wider">
            Latihan Cepat
          </h3>
          <div className="grid grid-cols-2 gap-gutter">
            <div className="glass-panel p-md rounded-xl shadow-sm border border-surface-container-highest active:scale-95 transition-transform cursor-pointer group">
              <div className="w-12 h-12 rounded-lg bg-secondary-container/10 flex items-center justify-center mb-md group-hover:bg-secondary-container/20 transition-colors">
                <span className="material-symbols-outlined text-secondary">
                  headset
                </span>
              </div>
              <h4 className="font-label-bold text-on-surface">Mendengar</h4>
              <p className="text-body-sm text-on-surface-variant">5 Menit</p>
            </div>
            <div className="glass-panel p-md rounded-xl shadow-sm border border-surface-container-highest active:scale-95 transition-transform cursor-pointer group">
              <div className="w-12 h-12 rounded-lg bg-primary-container/10 flex items-center justify-center mb-md group-hover:bg-primary-container/20 transition-colors">
                <span className="material-symbols-outlined text-primary">
                  menu_book
                </span>
              </div>
              <h4 className="font-label-bold text-on-surface">Membaca</h4>
              <p className="text-body-sm text-on-surface-variant">8 Menit</p>
            </div>
          </div>
        </section>

        {/* Current Path Section */}
        <section className="space-y-md">
          <h3 className="font-label-bold text-label-bold text-tertiary uppercase tracking-wider">
            Jalur Belajar
          </h3>
          <div className="relative pl-8 space-y-lg">
            {/* Vertical Progress Line */}
            <div className="absolute left-[15px] top-4 bottom-4 w-1 vertical-line-bg rounded-full opacity-30"></div>

            {/* Level: Beginner (Completed) */}
            <div className="relative">
              <div className="absolute -left-[23px] top-4 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm z-10"></div>
              <div className="glass-panel p-md rounded-xl shadow-sm border border-surface-container-highest flex items-center justify-between">
                <div className="flex items-center gap-md">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-primary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-lg-mobile text-headline-lg-mobile">
                      Pemula
                    </h4>
                    <p className="text-body-sm text-on-surface-variant">
                      Dasar-dasar Bahasa
                    </p>
                  </div>
                </div>
                <span className="text-primary font-label-bold text-label-md">
                  100%
                </span>
              </div>
            </div>

            {/* Level: Intermediate (Active) */}
            <div className="relative">
              <div className="absolute -left-[23px] top-4 w-4 h-4 rounded-full bg-secondary border-4 border-white shadow-md z-10 animate-pulse"></div>
              <div className="bg-white p-md rounded-xl shadow-md border-2 border-secondary-container flex flex-col gap-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-md">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-secondary">
                        bolt
                      </span>
                    </div>
                    <div>
                      <h4 className="font-headline-lg-mobile text-headline-lg-mobile">
                        Menengah
                      </h4>
                      <p className="text-body-sm text-on-surface-variant">
                        Percakapan Sehari-hari
                      </p>
                    </div>
                  </div>
                  <span className="text-secondary font-label-bold text-label-md">
                    45%
                  </span>
                </div>
                {/* Inner Progress Bar */}
                <div className="w-full h-3 bg-secondary-container/10 rounded-full overflow-hidden">
                  <div className="h-full bg-secondary rounded-full w-[45%]"></div>
                </div>
                <button className="w-full py-3 bg-secondary text-on-secondary rounded-lg font-label-bold active:scale-95 transition-transform">
                  Lanjutkan Belajar
                </button>
              </div>
            </div>

            {/* Level: Advanced (Locked) */}
            <div className="relative opacity-60">
              <div className="absolute -left-[23px] top-4 w-4 h-4 rounded-full bg-surface-dim border-4 border-white shadow-sm z-10"></div>
              <div className="glass-panel p-md rounded-xl shadow-sm border border-surface-container-highest flex items-center justify-between grayscale">
                <div className="flex items-center gap-md">
                  <div className="w-10 h-10 rounded-full bg-surface-dim/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-surface-variant">
                      lock
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-lg-mobile text-headline-lg-mobile">
                      Lanjut
                    </h4>
                    <p className="text-body-sm text-on-surface-variant">
                      Keahlian Profesional
                    </p>
                  </div>
                </div>
                <span className="text-on-surface-variant font-label-bold text-label-md">
                  0%
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-[env(safe-area-inset-bottom)] bg-surface/60 dark:bg-surface-dim/60 backdrop-blur-md shadow-[0px_-10px_25px_rgba(0,0,0,0.04)] rounded-t-xl">
        <a
          className="flex flex-col items-center justify-center bg-secondary-container dark:bg-secondary text-on-secondary-container dark:text-on-secondary rounded-full px-4 py-1 active:scale-95 transition-all duration-200"
          href="#"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            school
          </span>
          <span className="font-label-md text-label-md">Learn</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-highest transition-all duration-200 active:scale-95"
          href="#"
        >
          <span className="material-symbols-outlined">extension</span>
          <span className="font-label-md text-label-md">Modules</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-highest transition-all duration-200 active:scale-95"
          href="#"
        >
          <span className="material-symbols-outlined">quiz</span>
          <span className="font-label-md text-label-md">Practice</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-highest transition-all duration-200 active:scale-95"
          href="#"
        >
          <span className="material-symbols-outlined">person</span>
          <span className="font-label-md text-label-md">Profile</span>
        </a>
      </nav>
    </>
  );
}
