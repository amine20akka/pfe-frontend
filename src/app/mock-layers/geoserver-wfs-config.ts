import { AppConfigService } from '../services/app-config.service';

export function getGeoserverConfig(configService: AppConfigService) {
    const base = configService.get('geoserverBaseUrl');

    return {
        baseUrl: `${base}/drawing/ows`,
        params: {
            service: 'WFS',
            version: '1.1.0',
            request: 'GetFeature',
            outputFormat: 'application/json',
            srsname: 'EPSG:3857'
        }
    };
}