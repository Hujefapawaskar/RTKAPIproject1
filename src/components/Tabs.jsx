

import { useDispatch, useSelector } from 'react-redux';
import { setActiveTab } from '../redux/features/searchSlice';

const Tabs = () => {
    const tabs = [
      { key: 'videos', label: 'Videos' },
      { key: 'photos', label: 'Photos' },
      { key: 'saved', label: 'Saved' },
    ];
    const dispatch = useDispatch();
    const activeTab = useSelector((state) => state.search.activeTab);
    const savedCount = useSelector((state) => state.collection.items.length);
  return (
    <div className="mb-6 flex flex-wrap gap-3 rounded-2xl border border-gray-700/70 bg-gray-900/70 p-3 shadow-sm">
      {tabs.map((tab,idx) => (
        <button key={idx} 
        onClick={()=> {
            dispatch(setActiveTab(tab.key));
        }}
        className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition duration-200 active:scale-95 ${
          tab.key === activeTab
            ? 'bg-linear-to-r from-purple-500 to-cyan-500 text-white shadow-md'
            : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
        }`}
        >
          {tab.label}
          {tab.key === 'saved' && (
            <span className="ml-2 rounded-full bg-black/30 px-2 py-0.5 text-xs text-white">
              {savedCount}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

export default Tabs