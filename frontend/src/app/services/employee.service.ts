import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, Employee } from '../models/models';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
    private api = 'http://localhost:8080/api/employees';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Employee[]> {
        return this.http.get<ApiResponse<Employee[]>>(this.api).pipe(map(r => r.data));
    }

    getById(id: number): Observable<Employee> {
        return this.http.get<ApiResponse<Employee>>(`${this.api}/${id}`).pipe(map(r => r.data));
    }

    create(employee: Employee): Observable<Employee> {
        return this.http.post<ApiResponse<Employee>>(this.api, employee).pipe(map(r => r.data));
    }

    update(id: number, employee: Employee): Observable<Employee> {
        return this.http.put<ApiResponse<Employee>>(`${this.api}/${id}`, employee).pipe(map(r => r.data));
    }

    delete(id: number): Observable<void> {
        return this.http.delete<ApiResponse<void>>(`${this.api}/${id}`).pipe(map(r => r.data));
    }

    search(q: string): Observable<Employee[]> {
        return this.http.get<ApiResponse<Employee[]>>(`${this.api}/search?q=${q}`).pipe(map(r => r.data));
    }
}
