import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Productservice {

  constructor(private http:HttpClient){}
  url = "https://autocoolkh.com/api/setecproduct";

  GetApiProduct(){
    return this.http.get(this.url);
  }

  //  GetProductList(){
  //   return[
  //     {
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
  //   ]
  // }
}
