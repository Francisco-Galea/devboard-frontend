import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { Interview } from '../models/job-application.model';

export interface CreateInterviewRequest {
  jobApplicationId: string;
  type: string;
  notes: string | null;
  scheduledAt: string;
}

@Injectable({ providedIn: 'root' })

export class InterviewService {

  private readonly apiUrl = `${environment.apiUrl}/interviews`;

  constructor(private http: HttpClient) {}

  create(request: CreateInterviewRequest): Observable<Interview> {
    return this.http
      .post<ApiResponse<Interview>>(this.apiUrl, request)
      .pipe(map(r => r.data!));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  
}