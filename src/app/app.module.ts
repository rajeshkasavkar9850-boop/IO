import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { OneComponent } from './shared/components/one/one.component';
import { PostCardComponent } from './shared/components/post-card/post-card.component';
import { MatCardModule } from '@angular/material/card';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import { PostDashboardComponent } from './shared/components/post-dashboard/post-dashboard.component';
import { MobileCardComponent } from './shared/components/mobile-card/mobile-card.component';
import { MobileDashboardComponent } from './shared/components/mobile-dashboard/mobile-dashboard.component';
import { MovieCardComponent } from './shared/components/movie-card/movie-card.component';
import { MovieDashboardComponent } from './shared/components/movie-dashboard/movie-dashboard.component';


@NgModule({
  declarations: [
    AppComponent,
    OneComponent,
    PostCardComponent,
    PostDashboardComponent,
    MobileCardComponent,
    MobileDashboardComponent,
    MovieCardComponent,
    MovieDashboardComponent,
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatButtonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
