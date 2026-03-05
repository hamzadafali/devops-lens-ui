import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ProtocolInfoStore {
  readonly responseTimeMs = signal<string | null>(null);

  setResponseTime(value: string | null): void {
    this.responseTimeMs.set(value);
  }
}
