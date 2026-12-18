import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../environments/environment.development";

@Injectable({
    providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);

  post<T>(endpoint: string, data: unknown) {
    return this.http.post<T>(
      `${environment.apiUrl}${endpoint}`,
      data
    );
  }
  get<T>(endpoint: string) {
    return this.http.get<T>(
      `${environment.apiUrl}${endpoint}`
    );
  }
}