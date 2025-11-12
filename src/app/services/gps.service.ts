import { Injectable, signal } from '@angular/core';
import { Geolocation, Position } from '@capacitor/geolocation';

@Injectable({
  providedIn: 'root'
})
export class GpsService {
  position = signal<{ lat: number; lng: number } | null>(null);

  constructor() {
    this.initializeLocation();
  }

  async initializeLocation() {
    try {
      await this.getCurrentPosition();
      this.watchPosition();
    } catch (err) {
      console.error('Error al inicializar ubicación:', err);
    }
  }

  async getCurrentPosition() {
    const coordinates = await Geolocation.getCurrentPosition();
    this.position.set({
      lat: coordinates.coords.latitude,
      lng: coordinates.coords.longitude
    });
  }

  watchPosition() {
    Geolocation.watchPosition({}, (pos: Position | null, err) => {
      if (err) {
        console.error('Error al obtener posición:', err);
        return;
      }

      if (pos) {
        this.position.set({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
      }
    });
  }
}
