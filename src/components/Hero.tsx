import styled from 'styled-components';
import bgMobile from '../assets/Rectangle 58.svg';
import bgTablet from '../assets/Group 86.svg';
import bgDesktop from '../assets/Group 87.svg';

const HeroSection = styled.section`
  width: 100%;
  height: 286px;
  padding: 86px 20px 0;
  border-bottom-left-radius: 100px;
  box-sizing: border-box;

  background-color: ${({ theme }) => theme.colors.bgMain};
  background-image: url(${bgMobile});
  background-repeat: no-repeat;
  background-position: right 0 top 86px;
  background-size: auto 95px;

  @media (min-width: 768px) {
    height: 526px;
    padding: 80px 171px 0;
    background-image: url(${bgTablet});
    background-position: center top 28px;
    background-size: min(768px, 100%) auto;
  }

  @media (min-width: 1280px) {
    padding: 250px 0 0 max(229px, calc(50% - 411px));
    background-image: url(${bgDesktop});
    background-position: center top 28px;
    background-size: min(1280px, 100%) auto;
  }

  h1 {
    margin: 0;
    font: 900 46px/1.1 sans-serif;
    color: ${({ theme }) => theme.colors.textPrimary};

    @media (min-width: 768px) { font-size: 76px; }
    @media (min-width: 1280px) { font-size: 84px; }
  }

  p {
    margin: 6px 0 0 4px;
    font: 700 13px/1.2 sans-serif;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textSecondary};

    @media (min-width: 768px) {
      margin: 8px 0 0 16px;
      font-size: 16px;
      letter-spacing: 0.18em;
    }
  }
`;

export const Hero = () => (
  <HeroSection>
    <h1>InvestIQ</h1>
    <p>SMART FINANCE</p>
  </HeroSection>
);
