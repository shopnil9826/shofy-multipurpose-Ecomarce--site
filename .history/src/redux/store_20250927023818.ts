import { configureStore } from "@reduxjs/toolkit";
import shofyReducer from "./shopfySlice";

export const store = configureStore({
  reducer: {
    shofy: shopfyReducer, // slice name অনুযায়ী এখানে রাখতে হবে
  },
});

export type RootState = ReturnType<typeof store.getState>;
