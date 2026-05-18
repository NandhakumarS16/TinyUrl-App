// Displays a single Tiny URL item with copy, redirect, and delete functionality.
// Handles API interaction and communicates deletion events to parent components.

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
  deleteError = '';

  constructor(private service: TinyUrlService) {}

  /**
   * Builds backend redirect URL for short code.
   */
  get redirectUrl(): string {
    return `${environment.apiBaseUrl}/r/${this.item.shortCode}`;
  }

  /**
   * Copies short URL to clipboard.
   */
  copy(): void {
    navigator.clipboard.writeText(this.item.shortUrl).then(() => {
      this.copied = true;

      setTimeout(() => {
        this.copied = false;
      }, 2000);
    }).catch(() => {
      alert('Failed to copy URL.');
    });
  }

  /**
   * Deletes the short URL entry.
   */
  delete(): void {
    if (!confirm(`Delete /${this.item.shortCode}?`)) return;

    this.deleting = true;
    this.deleteError = '';

    this.service.delete(this.item.shortCode).subscribe({
      next: () => {
        this.deleted.emit(this.item.shortCode);
        this.deleting = false;
      },

      error: (err) => {
        this.deleting = false;

        this.deleteError =
          err?.error?.message ?? 'Failed to delete URL.';

        // Optional fallback alert (can remove if you prefer UI-only message)
        alert(this.deleteError);
      }
    });
  }
}