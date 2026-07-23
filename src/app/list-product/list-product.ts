import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../service/product';

@Component({
  selector: 'app-list-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list-product.html',
  styleUrl: './list-product.css'
})
export class ListProduct {

  products: any[] = [];

  constructor(private service: ProductService) {}

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct() {
    this.service.getProducts().subscribe({
      next: (res: any) => {
        this.products = res.products;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  currentPage =1;
  pageSize =7;
  get totalPages():number{
    return Math.ceil(this.products.length/this.pageSize);
  }
  get pageinatedProducts(){
    const start =(this.currentPage-1) *this.pageSize;
    return this.products.slice(start, start+this.pageSize)
  }
  nextPage(){
    if (this.currentPage<this.totalPages){
      this.currentPage ++;
    }
  }
  previousPage(){
    if (this.currentPage>1){
      this.currentPage--;
    }
  }
  firstPage(){
    this.currentPage=1;
  }
  lastPage(){
    this.currentPage=this.totalPages;
  }
}