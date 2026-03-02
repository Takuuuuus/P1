import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, Project } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ProjectService {
    private api = 'http://localhost:8080/api/projects';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Project[]> {
        return this.http.get<ApiResponse<Project[]>>(this.api).pipe(map(r => r.data));
    }

    getById(id: number): Observable<Project> {
        return this.http.get<ApiResponse<Project>>(`${this.api}/${id}`).pipe(map(r => r.data));
    }

    create(project: Project): Observable<Project> {
        return this.http.post<ApiResponse<Project>>(this.api, project).pipe(map(r => r.data));
    }

    update(id: number, project: Project): Observable<Project> {
        return this.http.put<ApiResponse<Project>>(`${this.api}/${id}`, project).pipe(map(r => r.data));
    }

    delete(id: number): Observable<void> {
        return this.http.delete<ApiResponse<void>>(`${this.api}/${id}`).pipe(map(r => r.data));
    }

    assignEmployee(projectId: number, employeeId: number): Observable<Project> {
        return this.http.post<ApiResponse<Project>>(`${this.api}/${projectId}/assign/${employeeId}`, {}).pipe(map(r => r.data));
    }

    removeEmployee(projectId: number, employeeId: number): Observable<Project> {
        return this.http.delete<ApiResponse<Project>>(`${this.api}/${projectId}/remove/${employeeId}`).pipe(map(r => r.data));
    }
}
