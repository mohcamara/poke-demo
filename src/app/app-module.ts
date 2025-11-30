import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MyComponent } from './my-component/my-component';
import { FormsModule } from '@angular/forms';
import { FilterPokemonPipePipe } from './filter-pokemon--pipe-pipe';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { PokeApiService } from './poke-api-service';
import { HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';
import { PokeInfo } from './poke-info/poke-info';

@NgModule({
  declarations: [
    App,
    MyComponent,
    FilterPokemonPipePipe,
    PokeInfo,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    MatSlideToggleModule,
    MatButtonModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(
      withFetch()
    ),
    PokeApiService
  ],
  bootstrap: [App]
})
export class AppModule { }
