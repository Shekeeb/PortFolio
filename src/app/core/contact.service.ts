import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { EMAILJS } from '../content/portfolio.content';

export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

/** Sends contact-form messages through EmailJS's REST API. */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  send(msg: ContactMessage): Observable<void> {
    return this.http
      .post(
        EMAILJS.endpoint,
        {
          service_id: EMAILJS.serviceId,
          template_id: EMAILJS.templateId,
          user_id: EMAILJS.publicKey,
          template_params: {
            from_name: msg.name,
            from_email: msg.email,
            subject: msg.subject,
            message: msg.message,
          },
        },
        { responseType: 'text' },
      )
      .pipe(map(() => undefined));
  }
}
