import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  contact={
    fullname:'',
    email:'',
    phone:'',
    message:''
  }
  contacts: any[]=[];
  saveData(){
     if(
        this.contact.fullname==='' ||
        this.contact.email==='' ||
        this.contact.message==='' ||
        this.contact.phone.length<0 
      ){
        alert("please Enter Your Information")
        return;
      }else{
        this.contacts.push({
          fullname: this.contact.fullname,
          email:    this.contact.email,
          phone:    this.contact.phone,
          message:  this.contact.message
        });
      }

    this.contact.fullname='';
    this.contact.email='';
    this.contact.phone='';
    this.contact.message='';
  }

}
