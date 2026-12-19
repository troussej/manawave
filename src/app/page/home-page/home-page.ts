
import { Component, computed, inject, model } from '@angular/core';
import { Wavelength } from 'app/component/wavelength/wavelength';

@Component({
  imports: [Wavelength],
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})
export class HomePage {

}
