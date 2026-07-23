import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Product } from './product/product';
import { Stock } from './stock/stock';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule,RouterLink,RouterLinkActive],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App  {
  protected readonly title = "WELCOME TO ANGULAR SW24";

  studentid: number = 100;
  studentname: string = "Sakana Huy";
  subject: string = "Web Development III";
  dateofbirth: Date = new Date("2026-04-16");

  protected readonly titles = "Product Information";

  productid: number = 1;
  productname: string = "Laptop";
  quantity: number = 2;
  price: number = 800;
  amount: number = this.quantity * this.price;
  description: string = "High performance laptop";
  createdate: Date = new Date("2026-04-02");
  categoryname: string ="computer";
}