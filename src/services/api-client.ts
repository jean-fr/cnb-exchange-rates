const CNB_URL = '/api/cnb';

export const fetchExchangeRates = async (): Promise<string> => {
    const response = await fetch(CNB_URL);
    return await response.text();
};