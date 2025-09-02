import styled, {createGlobalStyle} from "styled-components";

export const GlobalStyle = createGlobalStyle`
    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    body {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
        color: #1e293b;
        line-height: 1.6;
        min-height: 100vh;
        padding: 0;
    }

    #root {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        width: 100%;
    }

    h1, h2, h3, h4 {
        font-weight: 600;
        color: #0f172a;
    }
`;


export const AppContainer = styled.div`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    width: 100%;
`;

export const Header = styled.header`
    background: linear-gradient(135deg, #192540 0%, #741dd8 100%);
    color: white;
    padding: 2rem 0;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

export const HeaderContent = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;

    @media (max-width: 768px) {
        padding: 0 16px;
        text-align: center;
    }
`;


export const Title = styled.h1`
    font-size: 2rem;
    font-weight: 700;
    margin: 0;
    text-align: center;

    @media (max-width: 768px) {
        font-size: 1.5rem;
    }
`;

export const Subtitle = styled.p`
    opacity: 0.9;
    margin: 0.5rem 0 0 0;
    font-size: 1.1rem;
    text-align: center;
`;

export const MainContent = styled.main`
    flex: 1;
    padding: 2rem 0;
    display: flex;
    justify-content: center;
`;


export const Grid = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;
    margin-bottom: 2rem;

    @media (min-width: 1024px) {
        grid-template-columns: 1fr 1.2fr;
    }
`;

export const Card = styled.div`
    background: white;
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1);
    border: 1px solid #e2e8f0;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    width: 100%;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05);
    }

    max-height: 700px;
    overflow-y: auto;
`;

export const Footer = styled.footer`
    background: #f1f5f9;
    padding: 1.5rem 0;
    border-top: 1px solid #e2e8f0;
    margin-top: auto;
`;

export const FooterContent = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;

    @media (max-width: 768px) {
        padding: 0 16px;
        justify-content: center;
        text-align: center;
    }
`;

export const InfoText = styled.p`
    color: #64748b;
    margin: 0;
    font-size: 0.9rem;
`;