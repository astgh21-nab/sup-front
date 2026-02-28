// src/migration/service.js

import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/user/authentication/';
export const authService = {
  getByStatus: (status) => {
    return axios
      .get(TICKET_URL, { params: { status } })
      .then((response) => response.data);
  }
};