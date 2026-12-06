export interface CapturedLocation {
  status: 'captured' | 'declined' | 'unavailable';
  latitude?: number;
  longitude?: number;
  accuracyMeters?: number;
  capturedAt?: number;
}

/**
 * Quietly attempts a single non-intrusive browser geolocation lookup in the background.
 * Resolves cleanly regardless of permission outcome and displays zero UI banners or alerts.
 */
export function captureQuietLocation(): Promise<CapturedLocation> {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      resolve({ status: 'unavailable' });
      return;
    }

    try {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          const acc = pos.coords.accuracy;
          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            resolve({
              status: 'captured',
              latitude: Number(lat.toFixed(6)),
              longitude: Number(lng.toFixed(6)),
              accuracyMeters: Number.isFinite(acc) ? Math.round(acc) : undefined,
              capturedAt: Date.now(),
            });
          } else {
            resolve({ status: 'unavailable' });
          }
        },
        () => {
          resolve({ status: 'declined' });
        },
        {
          enableHighAccuracy: false,
          timeout: 6500,
          maximumAge: 300000,
        }
      );
    } catch {
      resolve({ status: 'unavailable' });
    }
  });
}
