import { Component } from '@angular/core';
import { Tilt3DDirective } from '../shared/directives/tilt-3d.directive';
import { BouncePressDirective } from '../shared/directives/bounce-press.directive';

@Component({
  selector: 'app-settings-panel',
  imports: [Tilt3DDirective],
  templateUrl: './settings-panel.html',
  styleUrl: './settings-panel.css',
})
export class SettingsPanel {}
