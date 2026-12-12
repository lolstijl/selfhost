import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tilt3DDirective } from '../shared/directives/tilt-3d.directive';
import { BouncePressDirective } from '../shared/directives/bounce-press.directive';
import { Settings } from '../settings';
import { searchEngines } from '../../objects/searchengine';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule, Tilt3DDirective, BouncePressDirective],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  settings = inject(Settings);

  searchEngine = this.settings.searchEngine;
  input = signal('');

  redirect(query : string) {
    if (query.trim() != ""){
      console.log()
      window.location.href = `${this.searchEngine.url}${encodeURIComponent(query.trim())}`
    }
  }
}
