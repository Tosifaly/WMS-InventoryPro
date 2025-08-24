import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inventory',
  imports: [FormsModule, CommonModule],
  templateUrl: './inventory.html',   // your file name is correct
  styleUrls: ['./inventory.css']
})
export class Inventory {  // make sure this class is exported
  httpclient = inject(HttpClient);

  inventoryDto: any[] = [];

  inventoryData = {
    productId: 0,
    productName: "",
    stockAvailable: 0,
    reorderStock: 0
  };

  isEditMode = false;

  ngOnInit(): void {
    this.loadInventory();
  }

  loadInventory(): void {
    const appUrl = "https://localhost:7165/api/inventory";
    this.httpclient.get<any[]>(appUrl).subscribe({
      next: data => this.inventoryDto = data,
      error: e => console.error(e)
    });
  }

  onSubmit(): void {
    const appUrl = "https://localhost:7165/api/inventory";
    const httpOptions = {
      headers: new HttpHeaders({
        'Authorization': 'Tosif-auth-token',
        'Content-Type': 'application/json'
      })
    };

    if (this.isEditMode) {
      this.httpclient.put(`${appUrl}/${this.inventoryData.productId}`, this.inventoryData, httpOptions)
        .subscribe({
          next: v => {
            console.log(v);
            this.loadInventory();
            this.resetForm();
          },
          error: e => console.error(e),
          complete: () => alert('Inventory Updated Successfully')
        });
    } else {
      this.httpclient.post(appUrl, this.inventoryData, httpOptions)
        .subscribe({
          next: v => {
            console.log(v);
            this.loadInventory();
            this.resetForm();
          },
          error: e => console.error(e),
          complete: () => alert('Inventory Saved Successfully')
        });
    }
  }

  editInventory(item: any): void {
    this.inventoryData = { ...item };
    this.isEditMode = true;
  }

  deleteInventory(id: number): void {
    if (!confirm("Do you want to delete?")) return;

    const appUrl = `https://localhost:7165/api/inventory/${id}`;
    this.httpclient.delete(appUrl).subscribe({
      next: v => {
        console.log('Deleted:', v);
        this.loadInventory();
      },
      error: e => console.error(e)
    });
  }
  trackById(index: number, item: any): number {
  return item.productId; // use a unique id to track each row
}


  resetForm(): void {
    this.inventoryData = {
      productId: 0,
      productName: "",
      stockAvailable: 0,
      reorderStock: 0
    };
    this.isEditMode = false;
  }
}
