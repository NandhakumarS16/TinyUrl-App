// Displays and manages the list of Tiny URLs, including search, refresh handling,
// debounced API calls, and handling deletion updates from child components.

import { Component, OnInit, Input, SimpleChanges, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { TinyUrlService } from '../../services/tiny-url.service';
import { TinyUrlModel } from '../../models/tiny-url.model';
import { UrlItemComponent } from '../url-item/url-item.component';

@Component({
  selector: 'app-url-list',
  standalone: true,
  imports: [CommonModule, FormsModule, UrlItemComponent],
  templateUrl: './url-list.component.html',
  styleUrls: ['./url-list.component.css']
})
export class UrlListComponent implements OnInit, OnChanges {
  @Input() refresh = 0; // increment to trigger reload from parent

  urls: TinyUrlModel[] = [];
  searchTerm = '';
  loading = false;
  private searchSubject = new Subject<string>();

  constructor(private service: TinyUrlService) {}

  ngOnInit(): void {
    this.loadUrls();
    // Debounce search input
    this.searchSubject.pipe(debounceTime(350), distinctUntilChanged()).subscribe(term => {
      this.loadUrls(term);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['refresh'] && !changes['refresh'].firstChange) {
      this.loadUrls(this.searchTerm);
    }
  }

  onSearch(): void {
    this.searchSubject.next(this.searchTerm);
  }

  loadUrls(search = this.searchTerm): void {
    this.loading = true;
    this.service.getPublic(search).subscribe({
      next: (data) => { this.urls = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  onDeleted(code: string): void {
    this.urls = this.urls.filter(u => u.shortCode !== code);
  }
}