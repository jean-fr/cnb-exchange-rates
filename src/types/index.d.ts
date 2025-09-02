export interface IRate {
    country: string;
    currency: string;
    amount: number;
    code: string;
    rate: number;
}

export interface IRatesData {
    date: string;
    sequence: string;
    rates: IExchangeRate[];
    columns: string[];
}
