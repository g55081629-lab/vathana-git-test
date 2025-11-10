import { Component } from '@angular/core';
import { Userservice } from '../services/userservice';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
  lsUser:any;

  constructor(private user: Userservice){
    this.user.GetApiUser().subscribe(data=>this.lsUser = data);
  }


  //   lsUser = [
  //   {userid: 1, username: 'admin', password: '12345678', email: 'info@gmail.com' , type: 'Manager'},
  //   {userid: 1, username: 'Vannda', password: '12345678', email: 'info@gmail.com' , type: 'Staff'},
  //   {userid: 1, username: 'G-Devith', password: '12345678', email: 'info@gmail.com' , type: 'Edit'}
    
  // ]
  // fnSave(){
  //   alert('Hello User');
  // }
}
