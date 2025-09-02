import {convertFromCzkToForeignCurrency} from "../services/converter.ts";
import {parseRates} from "../utils";
import {describe, expect, it} from 'vitest'
import {
    correctRatesData,
    invalidColumnsRatesData,
    invalidMetaRatesData,
    invalidNumberOfMinimumLinesRatesData,
    invalidRateLinesRatesData
} from "./helper.ts";

describe('rates parser and converter', () => {
    describe('rates parser', () => {
        it('should parse the headers, date, sequence number and rates', () => {
            const data = parseRates(correctRatesData);
            expect(data.date).toBe('01 Sep 2025');
            expect(data.sequence).toBe('169');
            expect(data.rates).toHaveLength(7);
            expect(data.rates[0].country).toBe('Australia');
            expect(data.rates[0].currency).toBe('dollar');
            expect(data.rates[0].amount).toBe(1);
            expect(data.rates[0].code).toBe('AUD');
            expect(data.rates[0].rate).toBe(13.669);
            expect(data.columns.length).toBe(5);
            expect(data.columns[0]).toBe('Country');
            expect(data.columns[1]).toBe('Currency');
            expect(data.columns[2]).toBe('Amount');
            expect(data.columns[3]).toBe('Code');
            expect(data.columns[4]).toBe('Rate');
        });

        it('should return an error for line < 3', () => {
            expect(() => parseRates(invalidNumberOfMinimumLinesRatesData)).toThrow("Invalid file content");
        });

        it('should return an error parsing meta data', () => {
            expect(() => parseRates(invalidMetaRatesData)).toThrow('Invalid file content - meta line');
        });

        it('should return an error parsing header line data', () => {
            expect(() => parseRates(invalidColumnsRatesData)).toThrow('Invalid file content - header line');
        });

        it('should return an error parsing wrong rates', () => {
            expect(() => parseRates(invalidRateLinesRatesData)).toThrow('Invalid file content - wrong lines');
        });
    });

    describe('rates converter', () => {
        it('should convert CZK to EUR correctly', () => {
            const data = parseRates(correctRatesData);
            const amount = convertFromCzkToForeignCurrency('EUR', 2500, data.rates);
            expect(amount).toBeCloseTo(102.29)
        });

        it('should convert CZK to CAD correctly', () => {
            const data = parseRates(correctRatesData);
            const amount = convertFromCzkToForeignCurrency('CAD', 10000, data.rates);
            expect(amount).toBeCloseTo(658.89)
        });

        it('should fail to convert CZK to EUR', () => {
            const data = parseRates(correctRatesData);
            const amount = convertFromCzkToForeignCurrency('EUR', 2500, data.rates);
            expect(amount).not.toBeCloseTo(100)
        });

    });
});
