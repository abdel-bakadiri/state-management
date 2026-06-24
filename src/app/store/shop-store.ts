import { computed, inject } from "@angular/core";
import { patchState, signalStore, withComputed, withHooks, withMethods, withState } from "@ngrx/signals";
import { initialShopState } from "./shop-state";
import { ProductInterface } from "../models/product-model";
import { HttpClient } from "@angular/common/http";
import { catchError, EMPTY, finalize, tap } from "rxjs";

export const ShopStore = signalStore(
  { providedIn: 'root' },
  withState(initialShopState),
  withComputed((store) => ({
    countItemsOfPanier: computed(() => store.panier().length)
  })),
  withMethods((store, http = inject(HttpClient)) => ({
    addToCart(product: ProductInterface) {
      const alreadyInCart = store.panier().some((p) => p.id === product.id);
      if (!alreadyInCart) {
        patchState(store, {
          panier: [...store.panier(), product]
        })
      }
    },
    removeFromCart(productId: number) {
      patchState(store, {
        panier: store.panier().filter((p) => p.id !== productId)
      })
    },
    loadProducts() {
      patchState(store, { isLoading: true, errorMessage: '' });
      http.get<ProductInterface[]>('http://localhost:3000/products').pipe(
        tap((products) => patchState(store, { products })),
        catchError((error) => {
          console.error("Error in http get product", error);
          patchState(store, { errorMessage: 'failed to return products', products: [] })
          return EMPTY;
        }),
        finalize(() => patchState(store, { isLoading: false }))
      ).subscribe();
    }
  })),
  withHooks({
    onInit(store) {
      store.loadProducts();
    }
  })
);