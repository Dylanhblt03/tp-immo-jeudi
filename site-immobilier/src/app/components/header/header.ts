import { Component, OnInit, signal } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { TypeModel } from '../../models/type-model';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {

  mesTypes = signal<TypeModel[]>([]);
  mesVilles = signal<any[]>([]);
  formulaire: FormGroup;

  constructor(private monApiService: ApiService, private router: Router, private fb: FormBuilder) {
    this.formulaire = this.fb.group({
      type: [''],
      ville: [''],
      budget: ['']
    });
  }

  ngOnInit(): void {
    this.monApiService.getTypes().subscribe({
      next: (response) => {
        this.mesTypes.set(JSON.parse(response));
      }
    });

    this.monApiService.getVilles().subscribe({
      next: (response) => {
        this.mesVilles.set(JSON.parse(response));
      }
    });
  }

  submitRecherche() {
    const valeurs = this.formulaire.value;
    this.router.navigate(['/recherche'], {
      queryParams: {
        type: valeurs.type,
        ville: valeurs.ville,
        budget: valeurs.budget
      }
    });
  }
}