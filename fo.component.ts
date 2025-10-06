import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fo.component.html',
  styleUrl: './fo.component.css'
})
export class FoComponent {
  orszagok = [
    { name: 'Magyarország', capital: 'Budapest', pop: 9700000 },
    { name: 'Ausztria', capital: 'Bécs', pop: 8900000 },
    { name: 'Szlovákia', capital: 'Pozsony', pop: 5500000 },
    { name: 'Románia', capital: 'Bukarest', pop: 19000000 },
    { name: 'Horvátország', capital: 'Zágráb', pop: 4000000 }
  ];
}