import { Injectable } from '@angular/core';
import { GeorefRequest } from '../dto/georef-request';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { GeorefResponse } from '../dto/georef-response';
import { GeorefLayer } from '../models/georef-layer.model';
import { RegeorefResponse } from '../dto/regeoref-response';
import { AppConfigService } from './app-config.service';

@Injectable({
  providedIn: 'root'
})
export class GeorefApiService {

  private apiUrl: string;
  
    constructor(private http: HttpClient, private config: AppConfigService) {
      this.apiUrl = this.config.get('georefApiUrl') + '/layer';
    }

  georeferenceImage(georefRequest: GeorefRequest, imageId: string): Observable<GeorefResponse> {
    return this.http.post<GeorefResponse>(`${this.apiUrl}/${imageId}`, georefRequest);
  }

  deleteGeorefLayerById(georefLayerId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${georefLayerId}`);
  }

  deleteGeorefLayerAndImageById(georefLayerId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/layer-and-image/${georefLayerId}`);
  }

  getAllGeorefLayers(): Observable<GeorefLayer[]> {
    return this.http.get<GeorefLayer[]>(`${this.apiUrl}`);
  }

  prepareRegeorefImage(imageId: string): Observable<RegeorefResponse> {
    return this.http.get<RegeorefResponse>(`${this.apiUrl}/${imageId}`);
  }
}
