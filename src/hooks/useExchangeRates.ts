import {useQuery} from '@tanstack/react-query';
import {getNextUpdateTimestampInMs, parseRates} from "../utils";
import {fetchExchangeRates} from "../services/api-client";
import type {IRatesData} from "../types";

export const useExchangeRates = () => {
    const msUntilUpdate = getNextUpdateTimestampInMs();
    return useQuery<IRatesData, Error>({
        queryKey: ['exchangeRates'],
        queryFn: async () => {
            const data = await fetchExchangeRates();
            return parseRates(data);
        },
        staleTime: msUntilUpdate,
        gcTime: 1000 * 60 * 60 * 24, // 24hours cache
        refetchOnWindowFocus: true,
        refetchOnReconnect: true,
        retry: 3,
        refetchInterval: msUntilUpdate,
        refetchIntervalInBackground: false,
    });
};