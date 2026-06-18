// ==========================================
// CORE SYSTEM (main.js)
// ==========================================

const CONFIG = {
    API_URL: 'https://improved-garbanzo-p7j5gj4vj6qjhvx9-5000.app.github.dev/api'
    };

    const Auth = {
        getToken: () => localStorage.getItem('token'),
            getUser: () => JSON.parse(localStorage.getItem('user')),
                logout: () => {
                        localStorage.removeItem('token');
                                localStorage.removeItem('user');
                                        window.location.href = 'login.html';
                                            }
                                            };

                                            // Reusable API Fetcher
                                            const fetchAPI = async (endpoint, options = {}) => {
                                                try {
                                                        const response = await fetch(`${CONFIG.API_URL}${endpoint}`, {
                                                                    ...options,
                                                                                headers: {
                                                                                                'Content-Type': 'application/json',
                                                                                                                ...options.headers
                                                                                                                            }
                                                                                                                                    });
                                                                                                                                            const data = await response.json();
                                                                                                                                                    return { ok: response.ok, status: response.status, data };
                                                                                                                                                        } catch (error) {
                                                                                                                                                                console.error(`API Error [${endpoint}]:`, error);
                                                                                                                                                                        return { ok: false, error: 'Network Connection Failed' };
                                                                                                                                                                            }
                                                                                                                                                                            };
                                                                                                                                                                            