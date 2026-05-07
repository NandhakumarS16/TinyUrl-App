// Provides HTTP communication between Angular frontend and Tiny URL backend API,
// handling CRUD operations and mapping standardized API responses.

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import {
  ApiResponse,
  TinyUrlModel,
  AddUrlRequest,
  UpdateUrlRequest
} from '../models/tiny-url.model';

@Injectable({ providedIn: 'root' })
export class TinyUrlService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  /** POST /api/add */
  add(payload: AddUrlRequest): Observable<TinyUrlModel> {
    return this.http
      .post<ApiResponse<TinyUrlModel>>(`${this.base}/api/add`, payload)
      .pipe(map(r => r.data));
  }

  /** GET /api/public?search= */
  getPublic(search: string = ''): Observable<TinyUrlModel[]> {
    let params = new HttpParams();
    if (search.trim()) params = params.set('search', search.trim());
    return this.http
      .get<ApiResponse<TinyUrlModel[]>>(`${this.base}/api/public`, { params })
      .pipe(map(r => r.data));
  }

  /** DELETE /api/delete/{code} */
  delete(code: string): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.base}/api/delete/${code}`);
  }

  /** DELETE /api/delete-all */
  deleteAll(): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.base}/api/delete-all`);
  }

  /** PUT /api/update/{code} */
  update(code: string, payload: UpdateUrlRequest): Observable<TinyUrlModel> {
    return this.http
      .put<ApiResponse<TinyUrlModel>>(`${this.base}/api/update/${code}`, payload)
      .pipe(map(r => r.data));
  }
}