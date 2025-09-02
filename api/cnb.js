const CNB_URL = 'https://www.cnb.cz/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing/daily.txt';

export default async function async(req, res) {
    try {
        const response = await fetch(CNB_URL);
        const data = await response.text();
        res.setHeader('Content-Type', 'text/plain');
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.status(200).send(data);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
}
