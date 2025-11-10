import { Component } from '@angular/core';
import { Categoryservice } from '../services/categoryservice';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class Category {
  lscategory:any;
  
    constructor(private category: Categoryservice){
      this.category.GetApiCategory().subscribe(data=>this.lscategory = data);
    }
  
  // lsCategory = [
  //   {id: 1, title: 'Samsung', Remark: 'Made in Korea'},
  //   {id: 2, title: 'LG', Remark: 'Made in Japan'}
  // ]

}
