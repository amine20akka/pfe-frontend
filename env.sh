#!/bin/sh
echo "🚀 Injecting runtime environment variables into config.json..."

cat <<EOF > /usr/share/nginx/html/assets/config/config.json
{
  "georefApiUrl": "${GEOREF_API_URL}",
  "drawingApiUrl": "${DRAWING_API_URL}",
  "geoserverBaseUrl": "${GEOSERVER_BASE_URL}"
}
EOF

echo "✅ Environment variables successfully injected!"
