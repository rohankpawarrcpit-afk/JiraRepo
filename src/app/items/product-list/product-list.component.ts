import { Component } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  products = [
    { name: 'iPhone 16', price: 1299 },
    { name: 'Samsung Galaxy S25', price: 1199 },
    { name: 'Pixel 10', price: 899 }
  ];
}
