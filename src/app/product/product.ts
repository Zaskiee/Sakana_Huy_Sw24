import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule , FormsModule ],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  searchText : string='';
  selectedCategory: string='';
  showDeleteModal=false;
  showEditModal=false;
  selectedId: number=0;
  editData: any={};
  
  product=[
    {
      productid:1,
      productname:"coca-cola",
      price : 2.50,
      quantity :430,
      description : "List of Product coca cola",
      created_date : new Date("2026-06-23"),
      Categoryname : "Soft Drink",
      image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwxtZhpYO7LyZeR10sI9i-EdqxW5TrzjQwQA&s"
    },
    {
      productid : 2,
      productname:"ABC",
      price : 2.70,
      quantity :330,
      description : "List of Product ABC beer",
      created_date : new Date(),
      Categoryname : "Beer",
      image:"https://cdn.s-liquor.com.kh/sliquors3/wp-content/uploads/2024/01/ABC-Singapore-Can-330ml.jpg?strip=all&webp=85&avif=80"
    },
     {
      productid :3,
      productname:"Pepsi",
      price : 6.70,
      quantity :360,
      description : "List of Product Pepsi",
      created_date : new Date(),
      Categoryname : "Soft Drink",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVBjvpPs3JsbTo7126UT0HC9i7wZ-xyjkd7w&s"
    },
     {
      productid : 4,
      productname:"Fanta",
      price : 2.30,
      quantity :200,
      description : "List of Product Fanta",
      created_date : new Date(),
      Categoryname : "Soft Drink",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW3y9tl3-JEQFWw0TR0hYQD2eCoWNlH_eiOg&s"
    },
     {
      productid : 5,
      productname:"Vital",
      price : 3.48,
      quantity :330,
      description : "List of Product Vital",
      created_date : new Date(),
      Categoryname : "Water",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx76J3sNziQRWm5dBoyRAPe94aRjqc4zKtvA&s"
    }
  ]
   // create function filterproduct
  get filterProduct(){
    return this.product.filter(p=>{
      const matchSearch=
            p.productname.toLowerCase().includes(this.searchText.toLowerCase()) || 
            p.productid.toString().includes(this.searchText);
            
            const matchcategory = 
            this.selectedCategory === '' || 
            p.Categoryname === this.selectedCategory;
            
            return matchSearch && matchcategory;
    });
  }

  // create function deleteproduct
  // deleteProduct(id: number){
  //   const confirmDelete = confirm(
  //     "Are you sure to delete product id: "+ id + "?"
  //   );
  //   if(confirmDelete){
  //     this.product = this.product.filter(
  //       (p)=> p.productid !==id
  //     );
  //   }else{
  //     alert("Cancel Delete Product! id: " +id)
  //   }
  // }

  deleteProduct(id : number){
    this.selectedId = id;
    this.showDeleteModal = true;
    
  }
  confirmDelete(){
    this.product = this.product.filter(
      (p)=> p.productid !== this.selectedId
    );
    this.showDeleteModal=false;
    alert("Product Delete Successfully!");
  }
  cancelDelete(){
    this.showDeleteModal=false;
  }

  // create function editproduct
  editProduct(product:any){
    const newName= prompt(
      'Edit Productname: ',product.productname
    );
    if(newName !== null && newName.trim() !==''){
      product.productname = newName;
      const newPrice= prompt(
        'Edit Pirce:',product.price
      );
      product.price = Number(newPrice);
      const newQuantity= prompt(
        'Edit Quantity:',product.quantity
      );
      product.quantity = Number(newQuantity);
      const newDescription= prompt(
        'Edit Description:',product.description
      );
      product.description =newDescription;
      const newCreatedate= prompt(
        'Edit CreateDate:',product.created_date
      );
      product.created_date = newCreatedate;

      alert("Product update successfully.");

    }else{
      alert("Product cancel update!");
    }
  }


  // deleteProduct(id: number){

  // }
}
