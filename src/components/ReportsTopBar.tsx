import { useState, useEffect } from 'react';
import styled from 'styled-components';

interface ReportsTopBarProps {
  balance: number;
  currentDate: Date;
  onBack: () => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onConfirmBalance: (newBalance: number) => void;
}

const MONTHS_UA = [
  'СІЧЕНЬ', 'ЛЮТИЙ', 'БЕРЕЗЕНЬ', 'КВІТЕНЬ', 'ТРАВЕНЬ', 'ЧЕРВЕНЬ',
  'ЛИПЕНЬ', 'СЕРПЕНЬ', 'ВЕРЕСЕНЬ', 'ЖОВТЕНЬ', 'ЛИСТОПАД', 'ГРУДЕНЬ',
];

const formatMoney = (value: number) =>
  value.toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(',', '.');

export default function ReportsTopBar({
  balance,
  currentDate,
  onBack,
  onPrevMonth,
  onNextMonth,
  onConfirmBalance,
}: ReportsTopBarProps) {
  const [balanceInput, setBalanceInput] = useState(() => formatMoney(balance));

  useEffect(() => {
    setBalanceInput(formatMoney(balance));
  }, [balance]);

  const handleConfirm = () => {
    const parsed = parseFloat(balanceInput.replace(/\s+/g, '').replace(',', '.'));
    if (!isNaN(parsed)) {
      onConfirmBalance(parsed);
      setBalanceInput(formatMoney(parsed));
    }
  };

  return (
    <TopBar>
      <BackButton type="button" onClick={onBack}>
        <ArrowIcon>←</ArrowIcon>
        <BackText>Повернутись на головну</BackText>
      </BackButton>

      <PeriodBlock>
        <PeriodTitle>Поточний період:</PeriodTitle>
        <PeriodControls>
          <NavArrow type="button" onClick={onPrevMonth}>‹</NavArrow>
          <PeriodValue>
            {MONTHS_UA[currentDate.getMonth()]} {currentDate.getFullYear()}
          </PeriodValue>
          <NavArrow type="button" onClick={onNextMonth}>›</NavArrow>
        </PeriodControls>
      </PeriodBlock>

      <BalanceBlock>
        <BalanceLabel>Баланс:</BalanceLabel>
        <BalanceInputWrap>
          <BalanceInput
            type="text"
            value={balanceInput}
            onChange={(e) => setBalanceInput(e.target.value)}
          />
          <span>UAH</span>
        </BalanceInputWrap>
        <ConfirmBtn type="button" onClick={handleConfirm}>
          ПІДТВЕРДИТИ
        </ConfirmBtn>
      </BalanceBlock>
    </TopBar>
  );
}

const TopBar = styled.div`display: flex; flex-direction: column; gap: 24px; margin-bottom: 32px; @media (min-width: 768px) { flex-direction: row; align-items: center; justify-content: space-between; }`;
const BackButton = styled.button`display: inline-flex; align-items: center; gap: 16px; border: none; background: transparent; padding: 0; color: rgba(82, 85, 95, 0.7); font-size: 12px; letter-spacing: 0.04em; align-self: flex-start; cursor: pointer; &:hover { color: #ff751d; }`;
const ArrowIcon = styled.span`color: #ff751d; font-size: 20px; font-weight: 700; line-height: 1;`;
const BackText = styled.span`display: none; @media (min-width: 768px) { display: inline; }`;
const BalanceBlock = styled.div`display: flex; flex-direction: column; align-items: center; gap: 8px; @media (min-width: 768px) { flex-direction: row; gap: 16px; order: 2; }`;
const BalanceLabel = styled.span`font-size: 12px; font-weight: 500; color: rgba(82, 85, 95, 0.7);`;
const BalanceInputWrap = styled.div`display: flex; align-items: center; justify-content: center; gap: 4px; width: 180px; height: 44px; border: 2px solid #ffffff; border-radius: 22px; background: transparent; font-weight: 700; font-size: 12px; color: #000000; padding: 0 12px; @media (min-width: 768px) { width: 125px; border-radius: 16px; }`;
const BalanceInput = styled.input`width: 72px; border: none; background: transparent; text-align: right; font-weight: 700; font-size: 12px; color: #000000; outline: none;`;
const ConfirmBtn = styled.button`display: none; @media (min-width: 1024px) { display: inline-flex; align-items: center; justify-content: center; width: 125px; height: 44px; border: 2px solid #ffffff; border-radius: 16px; background: transparent; color: rgba(82, 85, 95, 0.7); font-size: 12px; letter-spacing: 0.02em; cursor: pointer; &:hover { background: #ff751d; border-color: #ff751d; color: #ffffff; } }`;
const PeriodBlock = styled.div`display: flex; flex-direction: column; align-items: center; gap: 6px; @media (min-width: 768px) { order: 3; }`;
const PeriodTitle = styled.span`font-size: 12px; color: rgba(82, 85, 95, 0.7);`;
const PeriodControls = styled.div`display: flex; align-items: center; gap: 12px;`;
const PeriodValue = styled.span`min-width: 120px; text-align: center; font-weight: 700; font-size: 14px; letter-spacing: 0.02em; color: #000000;`;
const NavArrow = styled.button`border: none; background: transparent; color: #ff751d; font-size: 22px; font-weight: 700; line-height: 1; cursor: pointer; padding: 0 4px; &:hover { opacity: 0.75; }`;
