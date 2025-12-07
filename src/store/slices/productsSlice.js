import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productsAPI } from '../../api/productsAPI';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const products = await productsAPI.getAll();
      return products;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addProduct = createAsyncThunk(
  'products/addProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const newProduct = await productsAPI.create(productData);
      return newProduct;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, ...productData }, { rejectWithValue }) => {
    try {
      const updatedProduct = await productsAPI.update(id, productData);
      return updatedProduct;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      await productsAPI.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  filteredItems: [],
  favorites: JSON.parse(localStorage.getItem('favorites')) || [],
  filters: {
    type: '',
    location: '',
    age: '',
    size: '',
    gender: '',
  },
  searchTerm: '',
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.filteredItems = filterProducts(state.items, state.filters, state.searchTerm);
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.filteredItems = filterProducts(state.items, state.filters, state.searchTerm);
    },
    clearFilters: (state) => {
      state.filters = {
        type: '',
        location: '',
        age: '',
        size: '',
        gender: '',
      };
      state.searchTerm = '';
      state.filteredItems = state.items;
    },
    addToFavorites: (state, action) => {
      const productId = action.payload;
      if (!state.favorites.includes(productId)) {
        state.favorites.push(productId);
        localStorage.setItem('favorites', JSON.stringify(state.favorites));
      }
    },
    removeFromFavorites: (state, action) => {
      const productId = action.payload;
      state.favorites = state.favorites.filter(id => id !== productId);
      localStorage.setItem('favorites', JSON.stringify(state.favorites));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.filteredItems = filterProducts(state.items, state.filters, state.searchTerm);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
          state.filteredItems = filterProducts(state.items, state.filters, state.searchTerm);
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
        state.filteredItems = filterProducts(state.items, state.filters, state.searchTerm);
      });
  },
});

const filterProducts = (products, filters, searchTerm) => {
  return products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.breed.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !filters.type || product.type === filters.type;
    const matchesLocation = !filters.location || product.location === filters.location;
    const matchesAge = !filters.age || checkAgeRange(product.age, filters.age);
    const matchesSize = !filters.size || product.size === filters.size;
    const matchesGender = !filters.gender || product.gender === filters.gender;

    return matchesSearch && matchesType && matchesLocation && matchesAge && matchesSize && matchesGender;
  });
};

const checkAgeRange = (age, ageFilter) => {
  switch (ageFilter) {
    case 'young':
      return age <= 2;
    case 'adult':
      return age > 2 && age <= 7;
    case 'senior':
      return age > 7;
    default:
      return true;
  }
};

export const {
  setFilters,
  setSearchTerm,
  clearFilters,
  addToFavorites,
  removeFromFavorites,
} = productsSlice.actions;

export default productsSlice.reducer;