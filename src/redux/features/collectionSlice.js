import { createSlice } from '@reduxjs/toolkit';

const collectionSlice = createSlice({
	name: 'collection',
	initialState: {
		items: [],
	},
	reducers: {
		addSavedItem(state, action) {
			const exists = state.items.some(
				(item) => item.id === action.payload.id && item.type === action.payload.type
			);
			if (!exists) {
				state.items.push(action.payload);
			}
		},
		removeSavedItem(state, action) {
			state.items = state.items.filter(
				(item) => !(item.id === action.payload.id && item.type === action.payload.type)
			);
		},
		clearSavedItems(state) {
			state.items = [];
		},
	},
});

export const { addSavedItem, removeSavedItem, clearSavedItems } = collectionSlice.actions;
export default collectionSlice.reducer;
