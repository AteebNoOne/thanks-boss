import axios from "@/services/axios.js";

async function refreshToken() {
    try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
            const response = await axios.post('/user/api-token-refresh/', {
                refresh: refreshToken,
            });
            if (response.status === 200) {
                if (response.data.access) {
                    return true;
                }
            }
            return false;
        }

    } catch (error) {
        return false;
    }
}

export { refreshToken };
