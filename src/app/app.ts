import { Component, signal } from '@angular/core';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { HttpInspectorComponent } from './components/http-inspector/http-inspector.component';

@Component({
  selector: 'app-root',
  imports: [DashboardComponent, HttpInspectorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('DevOps-Lens-UI');
}
