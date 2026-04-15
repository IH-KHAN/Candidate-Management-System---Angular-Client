import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = 'http://localhost:5218/api/Candidate';

  constructor(private http: HttpClient) {}

  getCandidates(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  getCandidateById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }
  getSkills(): Observable<any> {
    return this.http.get(`${this.baseUrl}/Skills`);
  }
  deleteCandidate(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  saveCandidate(data: FormData, id: number = 0): Observable<any> {
    if (id > 0)
      return this.http.put(`${this.baseUrl}/${id}`, data, {
        responseType: 'text',
      });
    return this.http.post(this.baseUrl, data, { responseType: 'text' });
  }
}
