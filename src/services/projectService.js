// src/services/projectService.js

import axios from 'axios';

const PROJECT_URL = 'http://localhost:8080/api/user/authentication/projects/';

const projectService = {
    getAll: () => {
        return axios
            .get(PROJECT_URL)
            .then((response) => response.data);
    }
};

export default projectService;