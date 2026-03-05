import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 text-center">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">Error 404</p>
      <h1 className="mb-3 bg-linear-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-4xl font-extrabold text-transparent md:text-6xl">
        Page Not Found
      </h1>
      <p className="mb-8 max-w-xl text-gray-300">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="rounded-xl bg-linear-to-r from-purple-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:from-purple-400 hover:to-cyan-400 active:scale-95"
      >
        Back to Home
      </Link>
    </section>
  );
};

export default NotFound;
