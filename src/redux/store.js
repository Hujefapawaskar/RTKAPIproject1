import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './features/searchSlice';
import collectionReducer from './features/collectionSlice';

const COLLECTION_STORAGE_KEY = 'mediaExplorerSavedItems';

const loadSavedItems = () => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const serializedItems = localStorage.getItem(COLLECTION_STORAGE_KEY);
    if (!serializedItems) {
      return [];
    }

    const parsedItems = JSON.parse(serializedItems);
    return Array.isArray(parsedItems) ? parsedItems : [];
  } catch {
    return [];
  }
};

export const store = configureStore({

  preloadedState: {
    collection: {
      items: loadSavedItems(),
    },
  },

  reducer: {
    search :searchReducer,
    collection: collectionReducer,

  },

});

store.subscribe(() => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const state = store.getState();
    localStorage.setItem(COLLECTION_STORAGE_KEY, JSON.stringify(state.collection.items));
  } catch {
    // ignore localStorage errors
  }
});

export default store;