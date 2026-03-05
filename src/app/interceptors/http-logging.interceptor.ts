import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap } from 'rxjs';
import { ProtocolInfoStore } from '../stores/protocol-info.store';
import { HttpInspectorStore } from '../stores/http-inspector.store';

export const httpLoggingInterceptor: HttpInterceptorFn = (req, next) => {
  const protocolInfoStore = inject(ProtocolInfoStore);
  const inspectorStore = inject(HttpInspectorStore);

  console.info(`[HTTP] ${req.method} ${req.urlWithParams}`);

  return next(req).pipe(
    tap({
      next: (event) => {
        if (event instanceof HttpResponse) {
          const responseTime = event.headers.get('X-Response-Time-Ms');
          protocolInfoStore.setResponseTime(responseTime);

          const serverHeader = event.headers.get('Server');
          const idpModeHeader = event.headers.get('X-IDP-Mode');
          console.info('[HTTP Headers]', {
            Server: serverHeader,
            'X-IDP-Mode': idpModeHeader
          });

          inspectorStore.showStatus(event.status);
        }
      },
      error: (error) => {
        if (error instanceof HttpErrorResponse) {
          console.info('[HTTP Headers]', {
            Server: error.headers?.get('Server') ?? null,
            'X-IDP-Mode': error.headers?.get('X-IDP-Mode') ?? null
          });
          inspectorStore.showStatus(error.status || 0);
        }
      }
    })
  );
};
