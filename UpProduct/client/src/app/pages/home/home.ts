import { Component, inject,signal } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Component({
  imports: [],
  selector: 'app-home',
  standalone: true,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private apiService = inject(ApiService)
  response = signal('')

  ngOnInit() {
    this.apiService.getTest().subscribe({
      next:(data: any) => {
        this.response.set(data.message)
      },
      error: (error) => {
        console.error("API Error:", error);
        this.response.set("Erreur de communication avec le backend")
      }
    })
  }
}
