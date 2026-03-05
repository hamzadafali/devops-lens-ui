import { Component, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpInspectorStore } from '../../stores/http-inspector.store';
import { toObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { delay, filter, tap } from 'rxjs';

@Component({
  selector: 'app-http-inspector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './http-inspector.component.html'
})
export class HttpInspectorComponent {
  readonly store = inject(HttpInspectorStore);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    toObservable(this.store.toast)
      .pipe(
        filter((toast) => !!toast),
        tap(() => {}),
        delay(2200),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => this.store.hideToast());
  }
}
