import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import Geolocation from 'react-native-geolocation-service';
import { PermissionsAndroid, Platform } from 'react-native';

type LocationContextType = {
  location: string;
  locationEnabled: boolean;
  refreshLocation: () => void;
};

const LocationContext = createContext<LocationContextType>({
  location: '',
  locationEnabled: true,
  refreshLocation: () => {},
});

export const LocationProvider = ({ children }: any) => {
  const [location, setLocation] = useState('Mengambil lokasi...');
  const [locationEnabled, setLocationEnabled] = useState(true);


  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }

    return true;
  };

  const getLocation = async () => {
    const hasPermission = await requestPermission();

    if (!hasPermission) {
      setLocationEnabled(false);
      return;
    }

    Geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;
        const formatProvince = (province: string) => {
            if (province === 'Daerah Istimewa Yogyakarta') return 'DIY';
            return province;
        };

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            {
              headers: {
                'User-Agent': 'absensi-app',
              },
            }
          );

          const data = await res.json();

          const address = data.address || {};

          const city =
            address.city ||
            address.town ||
            address.village;

          const district =
            address.county || address.state_district;

          const province = address.state;

          

          if (district && province) {
            setLocation(`${district}, ${formatProvince(province)}`);
          } else if (city && formatProvince(province)) {
            setLocation(`${city}, ${formatProvince(province)}`);
          } else if (formatProvince(province)) {
            setLocation(formatProvince(province));
          } else {
            setLocation('Lokasi tidak ditemukan');
          }

          setLocationEnabled(true);
        } catch (err) {
          console.log('OSM ERROR:', err);

          setLocation(
            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
          );

          setLocationEnabled(true);
        }
      },
      error => {
        console.log('GPS ERROR:', error);
        setLocationEnabled(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      }
    );
  };
  

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <LocationContext.Provider
      value={{
        location,
        locationEnabled,
        refreshLocation: getLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);