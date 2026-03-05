import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8085/api/v1/projects';

  fetchProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl);
  }
}
