import { useState, useEffect } from 'react';
import styled from 'styled-components';

interface BalanceBarProps {
  balance?: number;
  hasTransactions?: boolean;
  onConfirmBalance: (newBalance: number) => void;
  onOpenReports?: () => void;
}

const formatMoney = (value?: number) => {
  const num = Number(value);
  const safeValue = isNaN(num) ? 0 : num;
  return safeValue
    .toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    .replace(',', '.');
};

export default function BalanceBar({
  balance = 0,
  hasTransactions = false,
  onConfirmBalance,
  onOpenReports,
}: BalanceBarProps) {
  const [inputValue, setInputValue] = useState(() => formatMoney(balance));

  useEffect(() => {
    setInputValue(formatMoney(balance));
  }, [balance]);

  const handleConfirm = () => {
    const parsed = parseFloat(inputValue.replace(/\s+/g, '').replace(',', '.'));
    if (!isNaN(parsed)) {
      onConfirmBalance(parsed);
      setInputValue(formatMoney(parsed));
    }
  };

  return (
    <BarWrapper>
      <ReportsBtn type="button" onClick={onOpenReports}>
        <span>Перейти до розрахунків</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 9.2H8V19H5V9.2ZM10.6 5H13.4V19H10.6V5ZM16.2 13H19V19H16.2V13Z" fill="#52555F" />
        </svg>
      </ReportsBtn>

      <BalanceGroup>
        <Label>Баланс:</Label>
        <Controls>
          <InputWrapper>
            <Input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <span>UAH</span>

            {!hasTransactions && balance === 0 && (
              <Tooltip>
                <TooltipTitle>Привіт! Для початку роботи внесіть свій поточний баланс рахунку!</TooltipTitle>
                <TooltipText>Ви не можете витрачати гроші, поки їх у Вас немає :)</TooltipText>
              </Tooltip>
            )}
          </InputWrapper>

          <ConfirmButton type="button" onClick={handleConfirm}>
            ПІДТВЕРДИТИ
          </ConfirmButton>
        </Controls>
      </BalanceGroup>
    </BarWrapper>
  );
}

const BarWrapper = styled.div`
  position: relative;
  z-index: 30;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  margin-bottom: 40px;

  @media (min-width: 768px) {
    flex-direction: row-reverse;
    justify-content: space-between;
    margin-bottom: 58px;
  }

  @media (min-width: 1024px) {
    justify-content: flex-end;
  }
`;

const ReportsBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 15px;
  border: none;
  background: transparent;
  padding: 0;
  font-family: inherit;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.04em;
  color: rgba(82, 85, 95, 0.7);
  cursor: pointer;
  transition: color 0.2s ease;

  svg path {
    transition: fill 0.2s ease;
  }

  &:hover {
    color: #ff751d;
    svg path {
      fill: #ff751d;
    }
  }
`;

const BalanceGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  @media (min-width: 768px) {
    flex-direction: row;
    gap: 20px;
  }

  @media (min-width: 1024px) {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
  }
`;

const Label = styled.span`
  font-weight: 500;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  color: rgba(82, 85, 95, 0.7);
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 140px;
  height: 44px;
  border: 2px solid #ffffff;
  border-radius: 22px 0 0 22px;
  font-weight: 700;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  color: #000000;
  padding: 0 12px;

  @media (min-width: 768px) {
    width: 125px;
    border-radius: 16px;
    margin-right: 15px;
  }
`;

const Input = styled.input`
  width: 72px;
  border: none;
  background: transparent;
  text-align: right;
  font-family: inherit;
  font-weight: 700;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  color: #000000;
  outline: none;
`;

const ConfirmButton = styled.button`
  width: 140px;
  height: 44px;
  border: 2px solid #ffffff;
  border-left: none;
  border-radius: 0 22px 22px 0;
  background: transparent;
  font-family: inherit;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: rgba(82, 85, 95, 0.7);
  cursor: pointer;
  transition: all 0.2s ease;

  @media (min-width: 768px) {
    width: 125px;
    border-left: 2px solid #ffffff;
    border-radius: 16px;
  }

  &:hover {
    background: #ff751d;
    border-color: #ff751d;
    color: #ffffff;
  }
`;

const Tooltip = styled.div`
  position: absolute;
  top: 56px;
  left: 0;
  width: 280px;
  padding: 24px 20px;
  border-radius: 30px;
  background: linear-gradient(117.84deg, #1d346a 2.84%, #031634 67.28%);
  box-shadow: 0 10px 60px rgba(170, 178, 197, 0.2);
  color: #ffffff;
  z-index: 200;

  &::before {
    content: '';
    position: absolute;
    top: -8px;
    left: 50px;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 8px solid #162b5c;
  }

  @media (min-width: 768px) {
    width: 288px;
    left: -10px;
  }
`;

const TooltipTitle = styled.p`
  margin: 0 0 12px;
  font-size: 14px;
  line-height: 1.43;
  font-weight: 400;
  letter-spacing: 0;
`;

const TooltipText = styled.p`
  margin: 0;
  font-size: 12px;
  line-height: 1.33;
  font-weight: 400;
  letter-spacing: 0;
  color: rgba(255, 255, 255, 0.85);
`;
