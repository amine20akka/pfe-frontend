import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { AppConfigService } from './app/services/app-config.service';
import { provideHttpClient } from '@angular/common/http';

async function bootstrap() {
  try {
    const response = await fetch('assets/config/config.json');
    if (!response.ok) throw new Error('Failed to load config.json');
    const config = await response.json();

    await bootstrapApplication(AppComponent, {
      ...appConfig,
      providers: [
        ...appConfig.providers,
        provideHttpClient(),
        { provide: AppConfigService, useValue: { get: (key: string) => config[key] } }
      ]
    });
  } catch (err) {
    console.error('Error during bootstrap:', err);
  }
}

bootstrap();
