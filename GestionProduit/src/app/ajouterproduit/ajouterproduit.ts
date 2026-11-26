import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Produit } from '../model/produit.model';
import { ProduitService } from '../services/produit.service';

@Component({
  selector: 'app-ajouterproduit',
  standalone: false,
  templateUrl: './ajouterproduit.html',
  styles: ``,
})
export class Ajouterproduit {

  constructor(private produitService: ProduitService, private router: Router) {}

  addProduit(f: NgForm) {
    if (f.invalid) return;

    const produit: Produit = f.value;   // { nomProduit, prixProduit, dateCreation }

    this.produitService.ajouterProduit(produit).subscribe(prod => {
      console.log(prod);
      this.router.navigate(['produits']);
    });
  }
}