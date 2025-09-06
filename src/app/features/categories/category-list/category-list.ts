import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule  ],
  templateUrl: './category-list.html',
  styleUrls: ['./category-list.css']
})
export class CategoryList implements OnInit {
  categories: any[] = [];
  apiUrl = 'http://localhost:3000/category';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.http.get<{ message: string; data: any[] }>(this.apiUrl).subscribe({
      next: (res) => {
        console.log(res);

        this.categories = res.data;
      },
      error: (err) => {
        console.error('Error fetching categories', err);
      }
    });
  }

  getFullImageUrl(imgPath: string): string {
    return `http://localhost:3000${imgPath}`; 
  }
}
