import { Component } from '@angular/core';

@Component({
  selector: 'app-signal-basic1',
  imports: [],
  templateUrl: './signal-basic1.html',
  styleUrl: './signal-basic1.css',
})
export class SignalBasic1 {
  productname = 'laptop';
  productprice = 1000;
  quantity = 1;
  total = this.productprice * this.quantity;

  increasequantity() {
    this.quantity++;
    this.calculateTotal()
  }

  Decreasequantity() {
    if (this.quantity > 1) {
      this.quantity--;
      this.calculateTotal()
    }
  }


  calculateTotal() {
    this.total = this.productprice * this.quantity;
  }


  get totalx(): number {
  return this.productprice * this.quantity;
}
}
