import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Categoryservice {

  constructor(private http:HttpClient){}
  url = "https://autocoolkh.com/api/seteccategory";

  GetApiCategory(){
    return this.http.get(this.url);
  }

  // GetCategoryList(){
  //   return[
  //      {id: 1, title: 'Samsung', Remark: 'Made in Korea'},
  //      {id: 2, title: 'LG', Remark: 'Made in Japan'}
  //   ]
  // }
}
