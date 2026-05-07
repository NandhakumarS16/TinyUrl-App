// Root application component that coordinates URL creation and list refresh behavior
// between child components in the Tiny URL application.

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UrlFormComponent } from './components/url-form/url-form.component';
import { UrlListComponent } from './components/url-list/url-list.component';
import { TinyUrlModel } from './models/tiny-url.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UrlFormComponent, UrlListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  refreshTrigger = 0;

  onUrlCreated(url: TinyUrlModel): void {
    // If not private, trigger list reload
    if (!url.isPrivate) this.refreshTrigger++;
  }
}