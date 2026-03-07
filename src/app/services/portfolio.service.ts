import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api';

  getHeroData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/hero`);
  }

  getExperienceData(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/experience`);
  }

  getProjectsData(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/projects`);
  }

  getSkillsData(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/skills`);
  }
}
