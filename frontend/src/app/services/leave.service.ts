import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, LeaveRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class LeaveService {
    private api = 'http://localhost:8080/api/leaves';

    constructor(private http: HttpClient) { }

    getAll(): Observable<LeaveRequest[]> {
        return this.http.get<ApiResponse<LeaveRequest[]>>(this.api).pipe(map(r => r.data));
    }

    getByEmployee(employeeId: number): Observable<LeaveRequest[]> {
        return this.http.get<ApiResponse<LeaveRequest[]>>(`${this.api}/employee/${employeeId}`).pipe(map(r => r.data));
    }

    create(leave: LeaveRequest): Observable<LeaveRequest> {
        return this.http.post<ApiResponse<LeaveRequest>>(this.api, leave).pipe(map(r => r.data));
    }

    approve(id: number): Observable<LeaveRequest> {
        return this.http.put<ApiResponse<LeaveRequest>>(`${this.api}/${id}/approve`, {}).pipe(map(r => r.data));
    }

    reject(id: number): Observable<LeaveRequest> {
        return this.http.put<ApiResponse<LeaveRequest>>(`${this.api}/${id}/reject`, {}).pipe(map(r => r.data));
    }

    delete(id: number): Observable<void> {
        return this.http.delete<ApiResponse<void>>(`${this.api}/${id}`).pipe(map(r => r.data));
    }
}
