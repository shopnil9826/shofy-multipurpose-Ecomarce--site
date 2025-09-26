import { configureStore } from "@reduxjs/toolkit";
import shopfyReducer from "./shopfySlice";

export const store = configureStore({
  reducer: {
    shpofy: shopfyReducer, // slice name অনুযায়ী এখানে রাখতে হবে
  },
});

export type RootState = ReturnType<typeof store.getState>;
