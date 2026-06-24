import { Component, computed, inject, signal } from '@angular/core';
import { ProductService } from './services/product-service';
import { ProductInterface } from './models/product-model';
import { AsyncPipe } from '@angular/common';
import { ShopStore } from './store/shop-store';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  productService = inject(ProductService);
  countProductsInPanier = this.productService.countItemsOfPanier;
  productsInPanier = this.productService.productsInPanier;
  isLoading = this.productService.isLoading;
  products$ = this.productService.getUsersByHttpClient();
  errorMessage = this.productService.errorMessage;

  isExpanded = signal<boolean>(true);
  textToggle = computed(() => this.isExpanded() ? 'Hide' : 'Show');
  toggleExpanded() {
    this.isExpanded.update((v) => !v);
  }

  addToCart(product: ProductInterface) {
    this.productService.addToCard(product);
  }

  onRemoveFromCard(productId: number) {
    this.productService.removeProductFromPanier(productId);
  }
}
