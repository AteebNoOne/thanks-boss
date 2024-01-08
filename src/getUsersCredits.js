import axios from "@/services/axios.js";

async function getUserCredits() {
    const accessToken = localStorage.getItem('accessToken');
    if (!accessToken) {
        return false;
    }
    try {
        const response = await axios.get('/user/', {
            headers: {
                Authorization: 'Bearer ' + accessToken
            }
        });
        if (response.data && response.data.crédit !== null) {
            if (response.data.crédit > 0) {
                return response.data.crédit;
            } else {
                return 0;
            }
        } else {
            return 0;
        }
    } catch (error) {
        console.error('Error fetching user credits:', error);
        return 0;
    }
}

export { getUserCredits };
