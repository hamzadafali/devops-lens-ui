import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-table.component.html'
})
export class ProjectTableComponent {
  @Input({ required: true }) projects: Project[] = [];

  resolveEnvStatus(project: Project, env: 'dev' | 'staging' | 'prod'): 'UP' | 'DOWN' {
    const statusKey = `${env}Status` as const;
    const upKey = `${env}Up` as const;
    const rawStatus = project[statusKey]?.toString().toUpperCase();
    if (rawStatus === 'UP') {
      return 'UP';
    }
    if (rawStatus === 'DOWN') {
      return 'DOWN';
    }
    if (typeof project[upKey] === 'boolean') {
      return project[upKey] ? 'UP' : 'DOWN';
    }
    if (env === 'prod' && project.status) {
      return project.status.toString().toUpperCase() === 'UP' ? 'UP' : 'DOWN';
    }
    if (env === 'prod' && typeof project.up === 'boolean') {
      return project.up ? 'UP' : 'DOWN';
    }
    return 'DOWN';
  }

  resolveVersion(project: Project, env: 'dev' | 'staging' | 'prod'): string {
    const key = `${env}Version` as const;
    return project[key] ?? 'N/A';
  }

  resolveUrl(project: Project, env: 'dev' | 'staging' | 'prod'): string {
    const key = `${env}Url` as const;
    return project[key] ?? project.url;
  }

  isProdBehind(project: Project): boolean {
    const staging = project.stagingVersion ?? '';
    const prod = project.prodVersion ?? '';
    if (!staging || !prod) {
      return false;
    }
    return this.compareVersions(staging, prod) > 0;
  }

  private compareVersions(a: string, b: string): number {
    const toParts = (value: string) =>
      value
        .split(/[^0-9]+/)
        .filter((part) => part.length > 0)
        .map((part) => Number(part));

    const left = toParts(a);
    const right = toParts(b);
    const max = Math.max(left.length, right.length);
    for (let i = 0; i < max; i += 1) {
      const l = left[i] ?? 0;
      const r = right[i] ?? 0;
      if (l > r) {
        return 1;
      }
      if (l < r) {
        return -1;
      }
    }
    return 0;
  }
}
