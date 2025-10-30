import { HttpClient, HttpEventType } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { filter, map, Observable } from 'rxjs';
import { UploadResponse } from '../dto/upload-response';
import { GeorefSettings } from '../interfaces/georef-settings';
import { GeorefImageDto } from '../dto/georef-image-dto';
import { AppConfigService } from './app-config.service';

@Injectable({
  providedIn: 'root'
})
export class ImageApiService {

  private apiUrl: string;
  
    constructor(private http: HttpClient, private config: AppConfigService) {
      this.apiUrl = this.config.get('georefApiUrl') + '/image';
    }

  uploadImage(file: File): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<UploadResponse>(`${this.apiUrl}/upload`, formData, {
      reportProgress: true,
      observe: 'events'
    }).pipe(
      filter(event => event.type === HttpEventType.Response),
      map(event => event.body as UploadResponse)
    );
  }

  updateGeorefParams(imageId: string, settings: GeorefSettings): Observable<GeorefImageDto> {
    const requestPayload = {
      id: imageId,
      transformationType: settings.transformationType,
      srid: settings.srid,
      resamplingMethod: settings.resamplingMethod,
      compression: settings.compressionType,
      outputFilename: settings.outputFilename
    };
    return this.http.put<GeorefImageDto>(`${this.apiUrl}/georef-params`, requestPayload);
  }

  deleteGeorefImageById(imageId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${imageId}`);
  }

  deleteGeorefImageByIdWithoutFile(imageId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/without-file/${imageId}`);
  }

  getGeorefImageById(imageId: string): Observable<GeorefImageDto> {
    return this.http.get<GeorefImageDto>(`${this.apiUrl}/${imageId}`);
  }

  loadUploadedImage(imageId: string): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${imageId}/file`, {
      responseType: 'blob'
    });
  }
}
