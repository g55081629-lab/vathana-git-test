import { Component } from '@angular/core';
import { Productservice } from '../services/productservice';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
    lsproduct:any;
  
    constructor(private Product: Productservice){
      this.Product.GetApiProduct().subscribe(data=>this.lsproduct = data);
    }
 

  //  lsProduct = [
  //   {
  //     id: 1, 
  //     model: 'MSI Cyborg 14 A13VF-216KH', 
  //     size: 'Made in Taiwan', 
  //     category: 'MSI', 
  //     productImage: 'assets/image/1.jpg'
  //   },
  //   {
  //     id: 2, 
  //     model: 'Lenovo Legion Pro 5', 
  //     size: 'Made in Japan', 
  //     category: 'Lenovo', 
  //     productImage: 'assets/image/2.jpg'
  //   },
  //   {
  //     id: 3, 
  //     model: 'ASUS ROG STRIX G614JU', 
  //     size: 'Made in Taipei', 
  //     category: 'ASUS', 
  //     productImage: 'assets/image/3.jpg'
  //   },
  //   {
  //     id: 4, 
  //     model: 'ASUS TUF F16 ( RTX 5060 )', 
  //     size: 'Made in Taipei', 
  //     category: 'ASUS', 
  //     productImage: 'assets/image/4.jpg'
  //   },
  //   {
  //     id: 5, 
  //     model: 'MSI Prestige 16 AI+ Evo B2VMG-052KH', 
  //     size: 'Made in Taiwan', 
  //     category: 'MSI', 
  //     productImage: 'assets/image/5.jpg'
  //   }
    

  // ]
}

