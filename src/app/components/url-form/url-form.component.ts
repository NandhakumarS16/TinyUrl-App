// Handles creation of Tiny URLs from user input, communicates with the API service,
// manages UI state (loading, success, error), and emits the created URL to parent components.

import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TinyUrlService } from '../../services/tiny-url.service';
import { TinyUrlModel } from '../../models/tiny-url.model';

@Component({
  selector: 'app-url-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './url-form.component.html',
  styleUrls: ['./url-form.component.css']
})
export class UrlFormComponent {
  @Output() urlCreated = new EventEmitter<TinyUrlModel>();

  url = '';
  isPrivate = false;
  loading = false;
  error = '';
  success = '';

  constructor(private service: TinyUrlService) {}

  submit(): void {
    this.error = '';
    this.success = '';

    if (!this.url.trim()) {
      this.error = 'Please enter a URL.';
      return;
    }

    this.loading = true;
    this.service.add({ url: this.url.trim(), isPrivate: this.isPrivate }).subscribe({
      next: (result) => {
        this.success = `Created: ${result.shortUrl}`;
        this.url = '';
        this.isPrivate = false;
        this.loading = false;
        this.urlCreated.emit(result);
        // Auto-copy to clipboard
        navigator.clipboard.writeText(result.shortUrl).catch(() => {});
      },
      error: (err) => {
        this.error = err?.error?.message ?? 'Failed to create short URL.';
        this.loading = false;
      }
    });
  }
}