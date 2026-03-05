import { Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.model';
import { ProjectTableComponent } from '../project-table/project-table.component';
import { RefreshButtonComponent } from '../refresh-button/refresh-button.component';
import { ProtocolInfoStore } from '../../stores/protocol-info.store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ProjectTableComponent,
    RefreshButtonComponent
  ],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {
  private readonly projectService = inject(ProjectService);
  private readonly destroyRef = inject(DestroyRef);
  readonly protocolInfoStore = inject(ProtocolInfoStore);

  readonly projects = signal<Project[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal<string | null>(null);
  readonly refreshTick = signal(0);

  readonly navItems = [
    { icon: 'dashboard', label: 'Ops Dashboard', active: true },
    { icon: 'server', label: 'Services', active: false },
    { icon: 'activity', label: 'Telemetry', active: false },
    { icon: 'settings', active: false, label: 'Settings' }
  ];

  constructor() {
    effect(() => {
      this.refreshTick();
      this.loadProjects();
    });
  }

  loadProjects(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.projectService
      .fetchProjects()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (projects) => {
          this.projects.set(projects ?? []);
          this.isLoading.set(false);
        },
        error: () => {
          this.errorMessage.set('Unable to load projects from DevOps Lens.');
          this.isLoading.set(false);
        }
      });
  }

  refreshAll(): void {
    this.refreshTick.update((value) => value + 1);
  }
}
