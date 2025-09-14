import axios from 'axios';
import Config from 'react-native-config';

const base = (Config.API_BASE_URL || '').replace(/\/+$/, '');
export const api = axios.create({ baseURL: base, timeout: 15000 });