import * as Location from 'expo-location';

export async function getCurrentLocation() {
  const { granted } = await Location.requestForegroundPermissionsAsync();

  if (!granted) return null;

  const location = await Location.getCurrentPositionAsync({});
  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
}