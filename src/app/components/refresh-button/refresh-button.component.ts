import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-refresh-button',
  standalone: true,
  templateUrl: './refresh-button.component.html'
})
export class RefreshButtonComponent {
  @Output() refresh = new EventEmitter<void>();
}
