import axios from 'axios';
import Router from 'next/router';

const api = axios.create({
  baseURL: 'https://staging.skilskul.co.id/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});

api.interceptors.request.use(
  config => config,
  error => Promise.reject(error)
);

api.interceptors.response.use(
  response => response,
  error => {
    const status = error?.response?.status;

    if (status === 401) {
      Router.replace('/');
    }

    return Promise.reject(error);
  }
);

export default api;
