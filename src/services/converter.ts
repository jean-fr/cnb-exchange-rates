import type {IRate} from "../types";

export const convertFromCzkToForeignCurrency=(
    currencyCode: string,
    amountInCZK: number,
    rates: IRate[]
): number | null =>{
    const rate = rates.find(r => r.code.toLowerCase() === currencyCode.toLowerCase());
    if (!rate) {
        return null;
    }
    const czkPerUnit = rate.rate / rate.amount;
    return amountInCZK / czkPerUnit;
}