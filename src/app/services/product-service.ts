import { computed, inject, Injectable, signal } from '@angular/core';
import { ProductInterface } from '../models/product-model';
import { HttpClient } from '@angular/common/http';
import { catchError, EMPTY, finalize, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  http = inject(HttpClient);
  isLoading = signal(false);
  errorMessage = signal('');
  productsOfPanierFromAPI = signal<ProductInterface[]>([]);
  productsInPanier = signal<ProductInterface[]>([]);

  getUsersByHttpClient(): Observable<ProductInterface[]> {
    this.isLoading.set(true);
    return this.http.get<ProductInterface[]>('http://localhost:3000/products').pipe(
      tap((products: ProductInterface[]) =>
        this.productsOfPanierFromAPI.set(products)
      ),
      catchError((error) => {
        this.errorMessage.set('Failed to return Product');
        console.error('error when get prodcuts', error)
        return EMPTY
      }),
      finalize(() => this.isLoading.set(false))
    );
  }

  addToCard(product: ProductInterface) {
    const alreadyInCart = this.productsInPanier().some(p => p.id === product.id);
    if (!alreadyInCart) {
      this.productsInPanier.update((value) => [...value, product]);
    }
  }


  countItemsOfPanier = computed(() => this.productsInPanier().length);


  removeProductFromPanier(productId: number) {
    this.productsInPanier.update(v => v.filter(p => p.id !== productId))
  }

}
