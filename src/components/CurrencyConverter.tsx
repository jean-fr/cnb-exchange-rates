import {useExchangeRates} from "../hooks/useExchangeRates";
import React, {useEffect, useState} from "react";
import {
    Button,
    Container,
    ConversionRate,
    ErrorMessage,
    Form,
    FormGroup,
    Input,
    Label,
    LoadingContainer,
    Result,
    ResultAmount,
    ResultDetails,
    ResultTitle,
    Select,
    Spinner
} from "../styles/converter";
import {Title} from "../styles/global";
import type {IRate} from "../types";
import {convertFromCzkToForeignCurrency} from "../services/converter.ts";

export const CurrencyConverter: React.FC = () => {
    const {data, isLoading, error} = useExchangeRates();
    const [amount, setAmount] = useState<string>('');
    const [selectedCurrency, setSelectedCurrency] = useState<string>('');
    const [convertedAmount, setConvertedAmount] = useState<number | null>(null);
    const [conversionRate, setConversionRate] = useState<number | null>(null);
    const [conversionError, setConversionError] = useState<string>();

    useEffect(() => {
        if (data && data.rates.length > 0 && !selectedCurrency) {
            setSelectedCurrency(data.rates[0].code);
        }
    }, [data, selectedCurrency]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !selectedCurrency || !data) {
            setConvertedAmount(null);
            return;
        }

        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount)) {
            setConversionError('Please enter a valid numeric amount.');
            return;
        }


        const selectedRate = data.rates.find(rate => rate.code === selectedCurrency);
        if (!selectedRate) {
            setConversionError('Selected currency not found in the rates data.');
            return;
        }

        const result = convertFromCzkToForeignCurrency(selectedCurrency, numericAmount, data.rates);
        setConvertedAmount(result);
        setConversionRate(selectedRate.rate);
        setConversionError(undefined);
    };


    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === '' || /^\d*\.?\d*$/.test(value)) {
            setAmount(value);
        }
    };

    if (isLoading) {
        return (
            <Container>
                <Title>Currency Converter</Title>
                <LoadingContainer>
                    <Spinner/>
                    <p>Loading exchange rates...</p>
                </LoadingContainer>
            </Container>
        );
    }

    if (error) {
        return (
            <Container>
                <Title>Currency Converter</Title>
                <ErrorMessage>
                    <strong>Error loading rates:</strong> {error.message}
                </ErrorMessage>
            </Container>
        );
    }

    if (!data) {
        return (
            <Container>
                <Title>Currency Converter</Title>
                <ErrorMessage>No data available for conversion</ErrorMessage>
            </Container>
        );
    }

    return (
        <Container>
            <Title>Currency Converter</Title>
            <Form onSubmit={handleSubmit}>
                <FormGroup>
                    <Label htmlFor="amount">Amount in CZK:</Label>
                    <Input
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={handleAmountChange}
                        placeholder="Enter amount"
                        required
                    />
                </FormGroup>

                <FormGroup>
                    <Label htmlFor="currency">Select Currency:</Label>
                    <Select
                        id="currency"
                        value={selectedCurrency}
                        onChange={(e) => {
                            setSelectedCurrency(e.target.value);
                            setConvertedAmount(null);
                        }}
                        required
                    >
                        {data.rates.map((rate: IRate) => (
                            <option key={rate.code} value={rate.code}>
                                {rate.code} - {rate.currency} ({rate.country})
                            </option>
                        ))}
                    </Select>
                </FormGroup>

                <Button type="submit" disabled={!amount || !selectedCurrency}>
                    Convert Currency
                </Button>
            </Form>

            {convertedAmount !== null && conversionRate !== null && (
                <Result>
                    <ResultTitle>Conversion Result</ResultTitle>
                    <ResultAmount>
                        {convertedAmount.toFixed(2)} {selectedCurrency}
                    </ResultAmount>
                    <ResultDetails>
                        {amount} CZK = {convertedAmount.toFixed(2)} {selectedCurrency}
                    </ResultDetails>
                    <ConversionRate>
                        Exchange rate: 1 {selectedCurrency} = {conversionRate.toFixed(4)} CZK
                    </ConversionRate>
                </Result>
            )}
            {conversionError && (
                <ErrorMessage>
                    <strong>Error:</strong> {conversionError}
                </ErrorMessage>
            )}
        </Container>
    );
};