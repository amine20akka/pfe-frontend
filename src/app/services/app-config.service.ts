import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {

  private config: { [key: string]: string } = {};

  constructor(private http: HttpClient) { }

  async load(): Promise<void> {
    const configUrl = 'assets/config/config.json';
    this.config = await firstValueFrom(this.http.get<{ [key: string]: string }>(configUrl));
  }

  get(key: string): any {
    return this.config[key];
  }
}
