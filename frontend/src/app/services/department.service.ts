import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, Department } from '../models/models';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
    private api = 'http://localhost:8080/api/departments';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Department[]> {
        return this.http.get<ApiResponse<Department[]>>(this.api).pipe(map(r => r.data));
    }

    getById(id: number): Observable<Department> {
        return this.http.get<ApiResponse<Department>>(`${this.api}/${id}`).pipe(map(r => r.data));
    }

    create(dept: Department): Observable<Department> {
        return this.http.post<ApiResponse<Department>>(this.api, dept).pipe(map(r => r.data));
    }

    update(id: number, dept: Department): Observable<Department> {
        return this.http.put<ApiResponse<Department>>(`${this.api}/${id}`, dept).pipe(map(r => r.data));
    }

    delete(id: number): Observable<void> {
        return this.http.delete<ApiResponse<void>>(`${this.api}/${id}`).pipe(map(r => r.data));
    }
}
