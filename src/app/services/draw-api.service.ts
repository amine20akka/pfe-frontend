import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LayerSchema } from '../interfaces/layer-schema';
import { FeatureUpdateRequest } from '../dto/feature-update-request';
import { FeatureUpdateResult } from '../dto/feature-update-result';
import { AppConfigService } from './app-config.service';

@Injectable({
  providedIn: 'root'
})
export class DrawApiService {

  private apiUrl: string;

  constructor(private http: HttpClient, private config: AppConfigService) {
    this.apiUrl = this.config.get('drawingApiUrl') + '/layers';
  }

  getLayerSchema(layerId: string): Observable<LayerSchema> {
    return this.http.get<LayerSchema>(`${this.apiUrl}/${layerId}/schema`);
  }

  updateFeature(updateRequest: FeatureUpdateRequest, featureId: string | number, layerId: string): Observable<FeatureUpdateResult> {
    return this.http.put<FeatureUpdateResult>(`${this.apiUrl}/${layerId}/features/${featureId}`, updateRequest);
  }

  deleteFeature(featureId: string | number, layerId: string): Observable<FeatureUpdateResult> {
    return this.http.delete<FeatureUpdateResult>(`${this.apiUrl}/${layerId}/features/${featureId}`);
  }

  insertFeature(insertRequest: FeatureUpdateRequest, layerId: string): Observable<FeatureUpdateResult> {
    return this.http.post<FeatureUpdateResult>(`${this.apiUrl}/${layerId}/features`, insertRequest);
  }
}
