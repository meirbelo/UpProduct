import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../environments/environment.development";

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private http = inject(HttpClient)

    getTest() {
        return this.http.get(`${environment.apiUrl}/auth/test`)
    }
}