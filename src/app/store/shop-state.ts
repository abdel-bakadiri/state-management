import { ProductInterface } from "../models/product-model";

export interface ShopState {
  isLoading: boolean,
  errorMessage: string,
  products: ProductInterface[],
  panier: ProductInterface[]
}
export const initialShopState: ShopState = {
  isLoading: false,
  errorMessage: '',
  products: [],
  panier: []
}
