// store.ts (usually in redux/store.ts)
import { configureStore } from '@reduxjs/toolkit'
import shopfyReducer from './shopfySlice' // Adjust the path as needed

export const store = configureStore({
  reducer: {
    shopfy: shopfyReducer, // This key must match what you use in useSelector
  },
})

// Export types for TypeScript
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch