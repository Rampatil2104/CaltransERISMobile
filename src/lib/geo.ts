import { Platform } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

export async function requestLocationOnce(): Promise<{ latitude: number; longitude: number }> {
  const perm =
    Platform.OS === 'ios'
      ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
      : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

  const status = await check(perm);
  if (status !== RESULTS.GRANTED) {
    const r = await request(perm);
    if (r !== RESULTS.GRANTED) {
      throw new Error('Location permission denied');
    }
  }

  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      p => resolve({ latitude: p.coords.latitude, longitude: p.coords.longitude }),
      e => reject(new Error(e.message || 'Failed to get location')),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  });
}
