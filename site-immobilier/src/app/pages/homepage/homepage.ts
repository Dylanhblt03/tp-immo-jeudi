import { Component } from '@angular/core';
import { QuiSommesNous } from "../../components/qui-sommes-nous/qui-sommes-nous";
import { NosOffres } from "../../components/nos-offres/nos-offres";
import { RouterLink } from '@angular/router'; 
import { Header } from "../../components/header/header"; 

@Component({
  selector: 'app-homepage',
  standalone: true, 
  imports: [QuiSommesNous, NosOffres, RouterLink, Header], 
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss',
})
export class Homepage {
}