import {useExchangeRates} from "../hooks/useExchangeRates.ts";
import React, {useState} from "react";
import {
    AmountCell,
    Container,
    CurrencyCode,
    EmptyState,
    ErrorContainer,
    FilterInfo,
    Header,
    LoadingContainer,
    RateValue,
    SearchContainer,
    SearchIcon,
    SearchInput,
    Spinner,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHeader,
    TableHeaderCell,
    TableRow,
    Title
} from "../styles/exchange-rate";

export const ExchangeRates: React.FC = () => {
    const {data, isLoading, error} = useExchangeRates();
    const [searchTerm, setSearchTerm] = useState('');

    if (isLoading) {
        return (
            <Container>
                <Title>Exchange Rates</Title>
                <LoadingContainer>
                    <Spinner/>
                    <p>Loading current exchange rates...</p>
                </LoadingContainer>
            </Container>
        );
    }

    if (error) {
        return (
            <Container>
                <Title>Exchange Rates</Title>
                <ErrorContainer>
                    <strong>Error loading rates:</strong> {error.message}
                    <p style={{marginTop: '0.5rem', fontSize: '0.9rem'}}>
                        Please check your connection and try again.
                    </p>
                </ErrorContainer>
            </Container>
        );
    }

    if (!data) {
        return (
            <Container>
                <Title>Exchange Rates</Title>
                <EmptyState>
                    <p>No exchange rate data available.</p>
                </EmptyState>
            </Container>
        );
    }

    const filteredRates = data.rates.filter(rate =>
        rate.currency.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rate.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rate.country.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Container>
            <Header>
                <Title>Exchange Rates</Title>
                <SearchContainer>
                    <SearchIcon>🔍</SearchIcon>
                    <SearchInput
                        type="text"
                        placeholder="Search currencies..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </SearchContainer>
            </Header>

            <TableContainer>
                <Table>
                    <TableHeader>
                        <tr>
                            {data.columns.map((column, index) => (
                                <TableHeaderCell key={index}>{column}</TableHeaderCell>
                            ))}
                        </tr>
                    </TableHeader>
                    <TableBody>
                        {filteredRates.map((rate, index) => (
                            <TableRow key={index}>
                                {data.columns.map((column, index) => {
                                    switch (column) {
                                        case 'Country':
                                            return (
                                                <TableCell key={index}>
                                                  <span style={{color: '#64748b', fontSize: '0.9rem'}}>
                                                    {rate.country}
                                                  </span>
                                                </TableCell>);
                                        case 'Currency':
                                            return (
                                                <TableCell key={index}>
                                                    <div style={{fontWeight: '600'}}>{rate.currency}</div>
                                                </TableCell>
                                            );
                                        case 'Amount':
                                            return (<TableCell
                                                key={index}><AmountCell>{rate.amount}</AmountCell></TableCell>);
                                        case 'Code':
                                            return (<TableCell
                                                key={index}><CurrencyCode>{rate.code}</CurrencyCode></TableCell>);

                                        case 'Rate':
                                            return (
                                                <TableCell key={index}><RateValue>{rate.rate.toFixed(4)} CZK</RateValue></TableCell>);
                                        default:
                                            return null;
                                    }
                                })}
                            </TableRow>))}
                    </TableBody>
                </Table>
            </TableContainer>

            {searchTerm && (
                <FilterInfo>
                    Showing {filteredRates.length} of {data.rates.length} currencies
                    {filteredRates.length === 0 && ' - No matches found'}
                </FilterInfo>
            )}
        </Container>
    );
};