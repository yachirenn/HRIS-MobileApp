import axios from 'axios';

export const BASE_URL = 'https://staging-satuintegritas.codingcollective.com/api';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export default client;