import styled from 'styled-components';

interface ReportsSummaryProps {
  totalExpense: number;
  totalIncome: number;
}

const formatMoney = (value: number) =>
  value.toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(',', '.');

export default function ReportsSummary({ totalExpense, totalIncome }: ReportsSummaryProps) {
  return (
    <SummaryCard>
      <SummaryItem>
        <SummaryLabel>Витрати:</SummaryLabel>
        <ExpenseValue>- {formatMoney(totalExpense)} грн.</ExpenseValue>
      </SummaryItem>
      <Divider />
      <SummaryItem>
        <SummaryLabel>Доходи:</SummaryLabel>
        <IncomeValue>+ {formatMoney(totalIncome)} грн.</IncomeValue>
      </SummaryItem>
    </SummaryCard>
  );
}

const SummaryCard = styled.div`display: flex; align-items: center; justify-content: space-around; background: #ffffff; border-radius: 20px; box-shadow: 5px 10px 20px rgba(170, 178, 197, 0.4); padding: 20px 12px; margin-bottom: 32px; @media (min-width: 768px) { border-radius: 30px; padding: 16px 32px; justify-content: center; gap: 24px; }`;
const SummaryItem = styled.div`display: flex; flex-direction: column; align-items: center; gap: 4px; @media (min-width: 768px) { flex-direction: row; gap: 15px; }`;
const SummaryLabel = styled.span`font-weight: 700; font-size: 14px; color: #52555f;`;
const ExpenseValue = styled.span`font-weight: 700; font-size: 14px; color: #e53935;`;
const IncomeValue = styled.span`font-weight: 700; font-size: 14px; color: #407946;`;
const Divider = styled.div`width: 1px; height: 70px; background: #e0e5eb; @media (min-width: 768px) { height: 36px; }`;
