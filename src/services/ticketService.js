// src/services/ticketService.js

import axios from 'axios';

const TICKET_URL = 'http://localhost:8080/api/user/authentication/tickets/';

const ticketService = {
    getAll: () => {
        return axios
            .get(TICKET_URL)
            .then((response) => response.data);
    },

    getByStatus: (status) => {
        return axios
            .get(TICKET_URL, { params: { status } })
            .then((response) => response.data);
    }
};

export default ticketService;