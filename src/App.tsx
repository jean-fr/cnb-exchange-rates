import {QueryClient} from "@tanstack/react-query";
import {PersistQueryClientProvider} from '@tanstack/react-query-persist-client';
import {createAsyncStoragePersister} from '@tanstack/query-async-storage-persister';
import {ExchangeRates} from "./components/ExchangeRates";
import {
    AppContainer,
    Card,
    Footer,
    FooterContent,
    GlobalStyle,
    Grid,
    Header,
    HeaderContent,
    InfoText,
    MainContent,
    Subtitle,
    Title
} from "./styles/global";
import {CurrencyConverter} from "./components/CurrencyConverter";

function App() {
    const persister = createAsyncStoragePersister({
        storage: window.localStorage,
    })
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                gcTime: 1000 * 60 * 60 * 24, // 24 hours (cacheTime)
            },
        },
    });

    return (
        <PersistQueryClientProvider
            client={queryClient}
            persistOptions={{persister}}>
            <GlobalStyle/>
            <AppContainer>
                <Header>
                    <div className="container">
                        <HeaderContent>
                            <div>
                                <Title>CNB Forex Portal</Title>
                                <Subtitle>Czech National Bank Exchange Rates</Subtitle>
                            </div>
                        </HeaderContent>
                    </div>
                </Header>

                <MainContent>
                    <div className="container">
                        <Grid>
                            <Card>
                                <CurrencyConverter/>
                            </Card>
                            <Card>
                                <ExchangeRates/>
                            </Card>
                        </Grid>

                    </div>
                </MainContent>

                <Footer>
                    <div className="container">
                        <FooterContent>
                            <div>
                                <InfoText>CNB Official exchange rates</InfoText>
                            </div>
                        </FooterContent>
                    </div>
                </Footer>
            </AppContainer>
        </PersistQueryClientProvider>
    )
}

export default App
