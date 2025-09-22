import { ProductType } from "@/app/components/type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface InitialState {
  cart: ProductType[];
  favorite: ProductType[];
  userInfo: null;
}

const initialState: InitialState = {
  cart: [],
  favorite: [],
  userInfo: null,
};

export const ShopfySlice = createSlice({
  name: "shopfy",
  initialState,
  reducers: {
    AddToCart: (state, action: PayloadAction<ProductType>) => {
      const existingProduct = state.cart.find(
        (item) => item.id === action.payload.id
      );
      if (existingProduct) {
        existingProduct.quantity! += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },

    increaseQuantity: (state, action: PayloadAction<string>) => {
      const existingProduct = state.cart.find(
        (item) => item.id === action.payload
      );
      if (existingProduct) {
        existingProduct.quantity! += 1;
      }
    },

    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const existingProduct = state.cart.find(
        (item) => item.id === action.payload
      );
      if (existingProduct && existingProduct.quantity! > 1) {
        existingProduct.quantity! -= 1;
      }
    },
  },
});

export const { AddToCart, increaseQuantity, decreaseQuantity } =
  ShopfySlice.actions;

export default ShopfySlice.reducer;
