import axios from 'axios';
import { NativeModules } from 'react-native';

export let BASE_URL = 'https://staging-HRISCodingCollective.codingcollective.com/api';
let ENV = '';

console.log('AppConfig', NativeModules.AppConfig);
// console.log('apiURL', NativeModules.AppConfig.apiUrl);

if (NativeModules.AppConfig.apiUrl) {
  BASE_URL = NativeModules.AppConfig.apiUrl;
  ENV = NativeModules.AppConfig.flavor;
}

console.log('BASE_URL', BASE_URL);
console.log('ENV', ENV);

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export default client;