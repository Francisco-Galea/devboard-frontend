import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import {
  JobApplication,
  JobApplicationDetail,
  CreateJobApplicationRequest,
  UpdateJobApplicationRequest,
  ChangeStatusRequest,
  ApplicationStatus
} from '../models/job-application.model';

@Injectable({ providedIn: 'root' })

export class JobApplicationService {

  private readonly apiUrl = `${environment.apiUrl}/jobapplications`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<JobApplication[]> {
    return this.http
      .get<ApiResponse<JobApplication[]>>(this.apiUrl)
      .pipe(map(r => r.data!));
  }

  getById(id: string): Observable<JobApplicationDetail> {
    return this.http
      .get<ApiResponse<JobApplicationDetail>>(`${this.apiUrl}/${id}`)
      .pipe(map(r => r.data!));
  }

  create(request: CreateJobApplicationRequest): Observable<JobApplication> {
    return this.http
      .post<ApiResponse<JobApplication>>(this.apiUrl, request)
      .pipe(map(r => r.data!));
  }

  update(id: string, request: UpdateJobApplicationRequest): Observable<JobApplication> {
    return this.http
      .put<ApiResponse<JobApplication>>(`${this.apiUrl}/${id}`, request)
      .pipe(map(r => r.data!));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  changeStatus(id: string, request: ChangeStatusRequest): Observable<ApplicationStatus> {
    return this.http
      .post<ApiResponse<ApplicationStatus>>(`${this.apiUrl}/${id}/status`, request)
      .pipe(map(r => r.data!));
  }
  
}