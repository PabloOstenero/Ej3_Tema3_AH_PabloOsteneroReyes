import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { GpsService } from './services/gps.service';
import {
  IonApp,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonText,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonSpinner
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NgIf,
    IonApp,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonText,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonSpinner
  ],
  template: `
    <ion-app>
      <ion-header>
        <ion-toolbar color="primary">
          <ion-title>GPS Tracker</ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-content class="ion-padding">
        <ion-card *ngIf="gps.position() as pos; else loading">
          <ion-card-header>
            <ion-card-title>Ubicación actual</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Latitud: {{ pos.lat }}</p>
            <p>Longitud: {{ pos.lng }}</p>
          </ion-card-content>
        </ion-card>

        <ng-template #loading>
          <p>Obteniendo ubicación...</p>
        </ng-template>
      </ion-content>
    </ion-app>
  `
})
export class AppComponent {
  gps = inject(GpsService);
}
