"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import MovieCard from "@/components/MovieCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import { getSuggestions } from "./actions";
import { EnrichedMovie } from "@/lib/types";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState<EnrichedMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Typewriter effect state
  const [displayText, setDisplayText] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const placeholders = [
    "یه فیلم حال خوب کن که تو فضای بازه و جایزه های زیادی گرفته ...",
    "یه سریال حال خوب کن واسه آموزش زبان ساده باشه و پر مخاطب شبیه فرندز...",
    "یه مستند راجع به کهکشانها و فضا که تصاویر خیره‌کننده داشته باشه...",
    "یه فیلم ترسناک که جامپ اسکر نداشته باشه و بیشتر اتمسفریک باشه...",
    "یه انیمیشن کوتاه و بامزه که مناسب بچه‌ها باشه و مفهوم دوستی رو یاد بده...",
    "فیلم‌های جدیدی که زندایا توش بازی کرده و امتیاز بالایی داره ...",
    "یه داستانی داشته باشه که طرف بیکار میشه بعد سالها و...",
    "یه فیلم واقعی که به مرده خیانت میشه، و از دید روانشناسی راهکار میده...",
    "فیلم‌هایی که امسال اسکار گرفتن و به فارسی دوبله شده باشن",
    "یه فیلم درام که در مورد سفر در زمان باشه و پایانش غافلگیرکننده باشه",
    "یه کمدی سیاه که در مورد سیاست باشه و خیلی خنده دار باشه",
    "یه فیلم اکشن که بدلکاری‌هاش واقعی باشه مثل جان ویک",
    "یه مستند جنایی واقعی که در مورد یه پرونده حل نشده باشه",
    "یه انیمه سینمایی با طراحی‌های خیره کننده شبیه کارهای استودیو جیبلی",
    "یه فیلم کلاسیک سیاه و سفید که دیدنش برای هر عشق سینمایی واجبه",
    "یه فیلم علمی تخیلی که در مورد هوش مصنوعی و آینده بشر باشه",
    "یه فیلم بیوگرافی در مورد یه هنرمند که زندگی سختی داشته",
    "یه فیلم معمایی که تا لحظه آخر نشه حدس زد قاتل کیه",
    "یه فیلم در مورد آشپزی و رستوران که آدمو گشنه کنه",
    "یه فیلم فانتزی با موجودات عجیب و غریب و دنیای متفاوت",
  ];

  const genres = [
    "اکشن", "کمدی", "درام", "ترسناک", "علمی تخیلی",
    "عاشقانه", "مستند", "انیمیشن", "ماجراجویی", "فانتزی",
    "جنایی", "معمایی", "هیجان انگیز", "تاریخی", "بیوگرافی",
    "موزیکال", "جنگی", "وسترن", "خانوادگی", "ورزشی",
    "فلسفی", "روانشناختی", "ابرقهرمانی", "سیاسی", "نوجوانی",
    "کودکانه", "رزمی", "ورزشی", "حماسی", "نوآر", "سایبرپانک", "کمدی سیاه"
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = placeholders[placeholderIndex];

    if (isDeleting) {
      // Quick clear: set to empty immediately after pause
      setDisplayText("");
      setIsDeleting(false);
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
      return;
    } else {
      timer = setTimeout(() => {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
      }, 50); // Faster typing speed
    }

    if (!isDeleting && displayText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 5000);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, placeholderIndex]);

  useEffect(() => {
    // Auto-focus the input on mount
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = async () => {
    if (!query.trim() || loading) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const results = await getSuggestions(query.trim());
      setMovies(results);

      // Scroll to results after a brief delay
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);
    } catch (err) {
      console.error("Error fetching suggestions:", err);
      setError("مشکلی پیش اومد. دوباره تلاش کن.");
    }
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen relative">
      <Header />


      {/* ─── Hero Section ──────────────── */}
      <main className="relative z-10">
        <section
          className={`flex flex-col items-center justify-center px-4 transition-all duration-700 ${hasSearched ? "min-h-[50vh] pt-24" : "min-h-screen"
            }`}
        >
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-10"
          >
            <h1
              className={`font-black tracking-tight bg-gradient-to-l from-purple-300 via-white to-cyan-300 
                           bg-clip-text text-transparent neon-glow-strong
                           transition-all duration-700 ${hasSearched ? "text-5xl sm:text-6xl" : "text-6xl sm:text-8xl md:text-9xl"
                }`}
            >
              بده ببینم
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className={`mt-4 text-white/30 transition-all duration-700 ${hasSearched ? "text-sm" : "text-base sm:text-lg"
                }`}
            >
              فیلم مناسب حال و هوای تو
            </motion.p>
          </motion.div>

          {/* Search Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={`w-full transition-all duration-700 ${hasSearched ? "max-w-xl" : "max-w-2xl"
              }`}
          >
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={displayText}
                disabled={loading}
                className="glass-input w-full px-6 py-4 sm:py-5 rounded-2xl
                           text-white text-base sm:text-lg text-right
                           placeholder:text-white/20
                           disabled:opacity-50 disabled:cursor-not-allowed"
              />

              {/* Search button */}
              <button
                onClick={handleSearch}
                disabled={loading || !query.trim()}
                className="absolute left-3 top-1/2 -translate-y-1/2
                           w-10 h-10 sm:w-12 sm:h-12 rounded-xl
                           bg-gradient-to-br from-purple-600 to-purple-800
                           flex items-center justify-center
                           text-white/80 hover:text-white
                           hover:shadow-lg hover:shadow-purple-600/20
                           disabled:opacity-30 disabled:cursor-not-allowed
                           transition-all duration-300"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>

            {/* Suggestion chips */}
            {!hasSearched && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="flex flex-wrap justify-center gap-2 mt-6"
              >
                {[
                  "هر چی جدیدتر بهتر",
                  "امتیاز بالا باشه",
                  "از اون معروفهایی که جایزه گرفته",
                  "دوبله شده باشه",
                ].map((chip) => {
                  const isActive = query.includes(chip);
                  return (
                    <button
                      key={chip}
                      onClick={() => {
                        setQuery(prev => {
                          if (prev.includes(chip)) {
                            return prev.replace(new RegExp(`,?\\s*${chip}`), "").replace(/^,\s*/, "").trim();
                          } else {
                            return prev ? `${prev}, ${chip}` : chip;
                          }
                        });
                        inputRef.current?.focus();
                      }}
                      className={`px-4 py-2 rounded-xl text-xs transition-all duration-300 border
                                 ${isActive
                          ? "bg-purple-600/20 border-purple-500/50 text-purple-200"
                          : "bg-white/[0.03] border-white/[0.06] text-white/30 hover:text-white/60 hover:bg-white/[0.06] hover:border-white/10"
                        }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </motion.div>
            )}

            {/* Genre Selection */}
            {!hasSearched && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="mt-12 w-full"
              >
                <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                  {genres.map((genre) => {
                    const isSelected = selectedGenres.includes(genre);
                    return (
                      <button
                        key={genre}
                        onClick={() => {
                          setSelectedGenres(prev =>
                            isSelected
                              ? prev.filter(g => g !== genre)
                              : [...prev, genre]
                          );
                        }}
                        className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 transform
                                   ${isSelected
                            ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30 scale-105 border-purple-500"
                            : "bg-white/[0.03] text-white/40 border border-white/[0.06] hover:bg-white/[0.08] hover:text-white/60 hover:scale-102"
                          } border`}
                      >
                        {genre}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </motion.div>
        </section>

        {/* ─── Results Section ─────────── */}
        <section ref={resultsRef} className="px-4 pb-20">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <LoadingSpinner />
              </motion.div>
            )}

            {error && !loading && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center py-16"
              >
                <p className="text-red-400/80 text-sm">{error}</p>
                <button
                  onClick={handleSearch}
                  className="mt-4 text-purple-400/60 text-xs hover:text-purple-300 
                             transition-colors duration-300"
                >
                  تلاش دوباره
                </button>
              </motion.div>
            )}

            {!loading && !error && movies.length > 0 && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-4xl mx-auto"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-center text-white/20 text-xs mb-8"
                >
                  {movies.length} فیلم برات پیدا کردم
                </motion.p>
                <div className="grid grid-cols-1 gap-4">
                  {movies.map((movie, index) => (
                    <MovieCard
                      key={movie.id || index}
                      movie={movie}
                      index={index}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
}
