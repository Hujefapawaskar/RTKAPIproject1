import { useDispatch, useSelector } from 'react-redux';
import { addSavedItem, removeSavedItem } from '../redux/features/collectionSlice';

const gradientThemes = [
  'from-fuchsia-500/30 via-purple-500/15 to-cyan-400/30',
  'from-rose-500/30 via-orange-400/15 to-amber-300/30',
  'from-cyan-400/30 via-blue-500/15 to-indigo-400/30',
  'from-emerald-400/30 via-teal-500/15 to-sky-400/30',
  'from-pink-500/30 via-violet-500/15 to-blue-400/30',
  'from-lime-400/30 via-emerald-500/15 to-cyan-400/30',
];

const getStableGradient = (item) => {
  const seed = `${item.type}-${item.id}`;
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(index);
    hash |= 0;
  }

  const safeIndex = Math.abs(hash) % gradientThemes.length;
  return gradientThemes[safeIndex];
};

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();
  const savedItems = useSelector((state) => state.collection.items);
  const cardGradient = getStableGradient(item);
  const isSaved = savedItems.some(
    (savedItem) => savedItem.id === item.id && savedItem.type === item.type
  );

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch(removeSavedItem(item));
      return;
    }

    dispatch(addSavedItem(item));
  };

  const openMedia = () => {
    window.open(item.src, '_blank', 'noopener,noreferrer');
  };

  const handleCardKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openMedia();
    }
  };

  return (
    <article
      className={`group h-full cursor-pointer overflow-hidden rounded-2xl border border-gray-700/80 bg-linear-to-b from-gray-900/90 to-gray-800/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/30 ${cardGradient}`}
      onClick={openMedia}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Open ${item.type}: ${item.title}`}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-gray-800">
        <img
          src={item.thumbnail}
          alt={item.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className={`pointer-events-none absolute inset-0 bg-linear-to-br ${cardGradient} opacity-35 mix-blend-overlay`} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/60 to-transparent" />
        {item.type === 'photo' && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex items-center rounded-full border border-white bg-black/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md">
              View Photo
            </span>
          </div>
        )}
        {item.type === 'video' && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-black/85 text-white shadow-lg backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                <path d="M8 6v12l10-6z" />
              </svg>
            </span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white">
          {item.type}
        </span>
        <div className="pointer-events-none absolute bottom-0  bg-black/55 px-3 py-2 backdrop-blur-sm w-full" >
          <h3 className="line-clamp-2 text-sm font-semibold text-gray-100">
            {item.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            handleSaveToggle();
          }}
          aria-label={isSaved ? 'Remove from saved' : 'Save item'}
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-xl text-red-500 transition duration-200 hover:scale-110 hover:bg-black/80 active:scale-95"
        >
          {isSaved ? '♥' : '♡'}
        </button>
      </div>
    </article>
  );
};

export default ResultCard