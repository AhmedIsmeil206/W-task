import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { SearchState } from '../../types/search';
import { searchService } from '../../services/searchService';

const initialState: SearchState = {
  query: '',
  suggestions: [],
  history: JSON.parse(localStorage.getItem('searchHistory') || '[]'),
  loading: false,
  error: null,
  showSuggestions: false,
};

export const fetchSearchSuggestions = createAsyncThunk(
  'search/fetchSuggestions',
  async (query: string) => {
    const suggestions = await searchService.getSearchSuggestions(query);
    return suggestions;
  }
);

export const performSearch = createAsyncThunk(
  'search/performSearch',
  async (query: string) => {
    const result = await searchService.searchJobs(query);
    return { query, result };
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    clearQuery: (state) => {
      state.query = '';
      state.suggestions = [];
      state.showSuggestions = false;
    },
    setShowSuggestions: (state, action: PayloadAction<boolean>) => {
      state.showSuggestions = action.payload;
    },
    addToHistory: (state, action: PayloadAction<string>) => {
      const query = action.payload.trim();
      if (query && !state.history.includes(query)) {
        state.history.unshift(query);
        state.history = state.history.slice(0, 10); 
        localStorage.setItem('searchHistory', JSON.stringify(state.history));
      }
    },
    removeFromHistory: (state, action: PayloadAction<string>) => {
      state.history = state.history.filter(item => item !== action.payload);
      localStorage.setItem('searchHistory', JSON.stringify(state.history));
    },
    clearHistory: (state) => {
      state.history = [];
      localStorage.removeItem('searchHistory');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
    
      .addCase(fetchSearchSuggestions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSearchSuggestions.fulfilled, (state, action) => {
        state.loading = false;
        state.suggestions = action.payload;
        state.showSuggestions = true;
      })
      .addCase(fetchSearchSuggestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch suggestions';
        state.suggestions = [];
      })
      .addCase(performSearch.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(performSearch.fulfilled, (state, action) => {
        state.loading = false;

        const query = action.payload.query.trim();
        if (query && !state.history.includes(query)) {
          state.history.unshift(query);
          state.history = state.history.slice(0, 10);
          localStorage.setItem('searchHistory', JSON.stringify(state.history));
        }
      })
      .addCase(performSearch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Search failed';
      });
  },
});

export const {
  setQuery,
  clearQuery,
  setShowSuggestions,
  addToHistory,
  removeFromHistory,
  clearHistory,
  clearError,
} = searchSlice.actions;

export default searchSlice.reducer;