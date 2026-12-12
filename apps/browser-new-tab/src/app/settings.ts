import { Injectable } from '@angular/core';
import { duckduckgo, google, iSearchEngine } from '../objects/searchengine';

export interface AppSettings {
  searchEngine: iSearchEngine
}

const DEFAULT_SETTINGS : AppSettings = {
  searchEngine: duckduckgo
};

@Injectable({
  providedIn: 'root',
})
export class Settings {
  searchEngine = DEFAULT_SETTINGS.searchEngine;
}
