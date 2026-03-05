import { useEffect } from "react";
import ResultGrid from "./components/ResultGrid";
import SearchBar from "./components/SearchBar";
import Tabs from "./components/Tabs";
import { Navigate, Route, Routes } from "react-router-dom";
import NotFound from "./components/NotFound";
import Lenis from "lenis";

const Home = () => {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-6 md:px-6 md:py-10">
      <header className="mb-6 text-center md:mb-8">
        <h1 className="bg-linear-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-3xl font-extrabold text-transparent md:text-5xl">
          Media Explorer
        </h1>
        <p className="mt-2 text-sm text-gray-300 md:text-base">
          Search stunning photos and videos with smooth interactions.
        </p>
      </header>
      <SearchBar />
      <Tabs />
      <ResultGrid />
    </main>
  );
};

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      smoothTouch: false,
    });

    let animationFrameId = 0;

    const raf = (time) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.22),transparent_35%),radial-gradient(circle_at_85%_15%,rgba(6,182,212,0.2),transparent_30%),linear-gradient(160deg,#0b1120_0%,#111827_45%,#020617_100%)]">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
  
};


export default App;
