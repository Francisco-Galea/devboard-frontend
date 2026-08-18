import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { Contact, CreateContactRequest, UpdateContactRequest } from '../models/contact.model';

@Injectable({ providedIn: 'root' })

export class ContactService {

  private readonly apiUrl = `${environment.apiUrl}/contacts`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Contact[]> {
    return this.http
      .get<ApiResponse<Contact[]>>(this.apiUrl)
      .pipe(map(r => r.data!));
  }

  getById(id: string): Observable<Contact> {
    return this.http
      .get<ApiResponse<Contact>>(`${this.apiUrl}/${id}`)
      .pipe(map(r => r.data!));
  }

  create(request: CreateContactRequest): Observable<Contact> {
    return this.http
      .post<ApiResponse<Contact>>(this.apiUrl, request)
      .pipe(map(r => r.data!));
  }

  update(id: string, request: UpdateContactRequest): Observable<Contact> {
    return this.http
      .put<ApiResponse<Contact>>(`${this.apiUrl}/${id}`, request)
      .pipe(map(r => r.data!));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  
}