import { Component, signal } from '@angular/core';
import { Pokemon } from '../pokemon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { PokeApiService } from '../poke-api-service';
import { PokeDescription } from '../../model';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-my-component',
  standalone: false,
  templateUrl: './my-component.html',
  styleUrl: './my-component.css',
})
export class MyComponent {
  id: string = ''

  showInfo =  signal(false)

  apiService: PokeApiService

  dataFromServer: Pokemon[] = []

  dataToShow: PokeDescription | undefined

  constructor(api: PokeApiService) {
    this.apiService = api

    this.apiService.getData("pokemon").subscribe(donnees => {
      this.dataFromServer.push(...donnees.results)
    })
    //this.data = this.apiService.getData("https://pokeapi.co/api/v2/pokemon?offset=20&limit=20")
  }

  /*pokemons: Array<Pokemon> = [
    new Pokemon(1, "Kanto", []),
    new Pokemon(2, "Taupiqueur", []),
    new Pokemon(3, "Voltorbe", []),
    new Pokemon(4, "Mew", []),
    new Pokemon(5, "Celebi", [])
  ]*/


  choix: Pokemon = this.dataFromServer[0]

  onClick() {

//    const data = await firstValueFrom(this.apiService.getPokeInfo(this.id));
    this.apiService.getPokeInfo(this.id).subscribe(data => {
        this.dataToShow = data
		console.log(this.dataToShow)
        this.showInfo.set(true)
          
    })
    
      
    
  }

  onChange(e: any) {
    this.id = e
  }
}
