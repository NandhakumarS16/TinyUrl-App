// Displays a single Tiny URL item, providing actions to copy the short link,
// generate redirect URL, and delete the URL, while communicating changes to parent components.

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TinyUrlService } from '../../services/tiny-url.service';
import { TinyUrlModel } from '../../models/tiny-url.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-url-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './url-item.component.html',
  styleUrls: ['./url-item.component.css']
})
export class UrlItemComponent {
  @Input() item!: TinyUrlModel;
  @Output() deleted = new EventEmitter<string>();

  copied = false;
  deleting = false;

  constructor(private service: TinyUrlService) {}

  get redirectUrl(): string {
    return `${environment.apiBaseUrl}/${this.item.shortCode}`;
  }

  copy(): void {
    navigator.clipboard.writeText(this.item.shortUrl).then(() => {
      this.copied = true;
      setTimeout(() => this.copied = false, 2000);
    });
  }

  delete(): void {
    if (!confirm(`Delete /${this.item.shortCode}?`)) return;
    this.deleting = true;
    this.service.delete(this.item.shortCode).subscribe({
      next: () => this.deleted.emit(this.item.shortCode),
      error: () => { this.deleting = false; }
    });
  }
}