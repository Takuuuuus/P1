import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ApiResponse, Stats } from '../models/models';

@Injectable({ providedIn: 'root' })
export class StatsService {
    private api = 'http://localhost:8080/api/stats';

    constructor(private http: HttpClient) { }

    getStats(): Observable<Stats> {
        return this.http.get<ApiResponse<Stats>>(this.api).pipe(map(r => r.data));
    }
}
