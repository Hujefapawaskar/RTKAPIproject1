import  { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPhotos , fetchVideos, } from '../api/mediaApi';
import { setResults , setLoading , setError  } from '../redux/features/searchSlice';
import ResultCard from './ResultCard';
import SkeletonLoader from './SkeletonLoader';
import ErrorState from './ErrorState';
import SavedPage from '../pages/SavedPage';


const ResultGrid = () => {
    const {query, activeTab, results, loading, error} = useSelector((state) => state.search);
  const savedItems = useSelector((state) => state.collection.items);
    const dispatch = useDispatch();
 
    
    const getData = async () => { 
      if (activeTab === 'saved') return;
        if (!query) return;
        dispatch(setLoading());
      let data= [];   
      try {
    if (activeTab === 'photos') { 
       let response = await fetchPhotos(query);
      data = response.results.map((items)=> ({
            id: items.id,
            thumbnail: items.urls.small,
            type: 'photo',
            title: items.alt_description || 'Untitled',
            src: items.urls.full,
            
        }));    
    }
    if (activeTab === 'videos') { 
        let response = await fetchVideos(query);
        data = response.videos.map((video) => ({
            id: video.id,
            thumbnail: video.image,
            type: 'video',
        title: video.user?.name ? `${query} • by ${video.user.name}` : `${query} video #${video.id}`,
        src: video.video_files?.[0]?.link || video.url,
        }));
    }
} catch (err) {
   
    dispatch(setError('Failed to fetch results. Please try again.',err.message));
    return;
}
    dispatch(setResults(data));

    }

    useEffect(() => {
    getData();
    }, [query, activeTab]);

  if (activeTab === 'saved') {
    return <SavedPage items={savedItems} />;
  }

  if (loading) {
    return <SkeletonLoader count={8} />;
  }
  if (error) {
    return <ErrorState message={error} onRetry={getData} />;
  }

  if (!query) {
    return (
      <div className="rounded-2xl border border-gray-700/70 bg-linear-to-br from-gray-900/80 to-gray-800/70 p-8 text-center">
        <h3 className="mb-2 text-xl font-semibold text-white">Start with a search</h3>
        <p className="text-sm text-gray-300">Search for photos or videos to explore beautiful media cards.</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-700/70 bg-linear-to-br from-gray-900/80 to-gray-800/70 p-8 text-center">
        <h3 className="mb-2 text-xl font-semibold text-white">No results found</h3>
        <p className="text-sm text-gray-300">Try another keyword or switch between Photos and Videos.</p>
      </div>
    );
  }

  return (
    <>
    <div className="result-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {results.map((item) => (
        <ResultCard key={item.id} item={item} />
        ))} 
    </div>
    </>
  )
}

export default ResultGrid