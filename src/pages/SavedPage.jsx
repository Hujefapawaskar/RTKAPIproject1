import ResultCard from '../components/ResultCard';

const SavedPage = ({ items }) => {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-gray-700/70 bg-linear-to-br from-gray-900/80 to-gray-800/70 p-8 text-center">
        <h3 className="mb-2 text-xl font-semibold text-white">No saved items yet</h3>
        <p className="text-sm text-gray-300">Tap the heart icon on any card to save it here.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <ResultCard key={`${item.type}-${item.id}`} item={item} />
      ))}
    </div>
  );
};

export default SavedPage;
