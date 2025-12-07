import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { requestsAPI } from '../../api/requestsAPI';

// Async thunks
export const fetchRequests = createAsyncThunk(
  'requests/fetchRequests',
  async (_, { rejectWithValue }) => {
    try {
      const requests = await requestsAPI.getAll();
      return requests;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addRequest = createAsyncThunk(
  'requests/addRequest',
  async (requestData, { rejectWithValue }) => {
    try {
      const newRequest = await requestsAPI.create(requestData);
      return newRequest;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateRequestStatus = createAsyncThunk(
  'requests/updateRequestStatus',
  async ({ id, status, adminNote }, { rejectWithValue }) => {
    try {
      const updatedRequest = await requestsAPI.updateStatus(id, status, adminNote);
      return updatedRequest;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteRequest = createAsyncThunk(
  'requests/deleteRequest',
  async (id, { rejectWithValue }) => {
    try {
      await requestsAPI.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  statistics: {
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  },
};

const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    calculateStatistics: (state) => {
      state.statistics.total = state.items.length;
      state.statistics.pending = state.items.filter(req => req.status === 'pending').length;
      state.statistics.approved = state.items.filter(req => req.status === 'approved').length;
      state.statistics.rejected = state.items.filter(req => req.status === 'rejected').length;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch requests
      .addCase(fetchRequests.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRequests.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchRequests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add request
      .addCase(addRequest.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // Update request status
      .addCase(updateRequestStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Delete request
      .addCase(deleteRequest.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  },
});

export const { calculateStatistics } = requestsSlice.actions;

export default requestsSlice.reducer;