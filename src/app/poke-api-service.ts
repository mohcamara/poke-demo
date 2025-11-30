import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Data } from './data';
import { Pokemon } from './pokemon';
import { PokeDescription } from '../model';

@Injectable({
  providedIn: 'root'
})
export class PokeApiService {

	private baseUrl: string = "https://pokeapi.co/api/v2/"

  	http: HttpClient
  
	constructor(client: HttpClient) {
		this.http = client
	}

  getData(url: string) {
	return this.http.get<Data>(this.baseUrl + url)
  }

  getPokeInfo(name: string) {
	return this.http.get<PokeDescription>(this.baseUrl + "pokemon/" + name)
  }
}
