import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, Attendance } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AttendanceService {
    private api = 'http://localhost:8080/api/attendances';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Attendance[]> {
        return this.http.get<ApiResponse<Attendance[]>>(this.api).pipe(map(r => r.data));
    }

    getByEmployee(employeeId: number): Observable<Attendance[]> {
        return this.http.get<ApiResponse<Attendance[]>>(`${this.api}/employee/${employeeId}`).pipe(map(r => r.data));
    }

    getByDate(date: string): Observable<Attendance[]> {
        return this.http.get<ApiResponse<Attendance[]>>(`${this.api}/date/${date}`).pipe(map(r => r.data));
    }

    create(attendance: Attendance): Observable<Attendance> {
        return this.http.post<ApiResponse<Attendance>>(this.api, attendance).pipe(map(r => r.data));
    }

    update(id: number, attendance: Attendance): Observable<Attendance> {
        return this.http.put<ApiResponse<Attendance>>(`${this.api}/${id}`, attendance).pipe(map(r => r.data));
    }

    delete(id: number): Observable<void> {
        return this.http.delete<ApiResponse<void>>(`${this.api}/${id}`).pipe(map(r => r.data));
    }
}
