import { Component, input } from '@angular/core';
import { LucideMail } from '@lucide/angular';
import type { Portfolio } from '../../models/portfolio';

@Component({
  selector: 'app-contact',
  imports: [LucideMail],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  readonly contact = input.required<Portfolio['contact']>();
}
