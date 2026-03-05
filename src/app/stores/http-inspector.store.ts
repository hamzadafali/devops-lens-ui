import { Injectable, signal } from '@angular/core';

interface InspectorToast {
  status: number;
  visible: boolean;
}

@Injectable({ providedIn: 'root' })
export class HttpInspectorStore {
  readonly toast = signal<InspectorToast | null>(null);

  showStatus(status: number): void {
    this.toast.set({ status, visible: true });
  }

  hideToast(): void {
    const current = this.toast();
    if (!current) {
      return;
    }
    this.toast.set({ ...current, visible: false });
  }
}
