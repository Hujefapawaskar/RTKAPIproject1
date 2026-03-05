const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="rounded-2xl border border-red-400/40 bg-linear-to-br from-red-950/40 to-gray-900 p-6 text-center shadow-lg">
      <h3 className="mb-2 text-lg font-semibold text-red-300">Something went wrong</h3>
      <p className="mb-4 text-sm text-red-100/80">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:scale-105 hover:bg-red-400 active:scale-95"
      >
        Try again
      </button>
    </div>
  );
};

export default ErrorState;
