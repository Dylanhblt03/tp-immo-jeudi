import { Component, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api-service';

@Component({
  selector: 'app-recherche',
  imports: [], 
  templateUrl: './recherche.html',
  styleUrl: './recherche.scss',
})
export class Recherche implements OnInit {

  mesOffres = signal<any[]>([]);

  constructor(private monApiService: ApiService) {}

  ngOnInit(): void {
    this.monApiService.getOffres().subscribe({
      next: (response) => {
        this.mesOffres.set(JSON.parse(response));
      }
    });
  }
}