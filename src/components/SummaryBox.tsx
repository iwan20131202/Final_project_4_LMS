import styled from 'styled-components';
import type { Transaction } from '../pages/DashboardPage';

interface SummaryBoxProps {
  items: Transaction[];
}

const MONTHS_UA = [
  'СІЧЕНЬ', 'ЛЮТИЙ', 'БЕРЕЗЕНЬ', 'КВІТЕНЬ', 'ТРАВЕНЬ', 'ЧЕРВЕНЬ',
  'ЛИПЕНЬ', 'СЕРПЕНЬ', 'ВЕРЕСЕНЬ', 'ЖОВТЕНЬ', 'ЛИСТОПАД', 'ГРУДЕНЬ',
];

export default function SummaryBox({ items }: SummaryBoxProps) {
  const summary = items.reduce<Record<string, number>>((acc, tx) => {
    const monthIdx = new Date(tx.date).getMonth();
    const label = MONTHS_UA[monthIdx] || 'ІНШЕ';
    acc[label] = (acc[label] || 0) + tx.amount;
    return acc;
  }, {});

  const entries = Object.entries(summary);

  return (
    <Box>
      <Title>ЗВЕДЕННЯ</Title>
      <List>
        {entries.map(([month, total]) => (
          <Item key={month}>
            <span>{month}</span>
            <span>{total.toFixed(2)}</span>
          </Item>
        ))}
        {Array.from({ length: Math.max(0, 6 - entries.length) }).map((_, i) => (
          <Item key={`empty-${i}`}>
            <span>&nbsp;</span>
            <span></span>
          </Item>
        ))}
      </List>
    </Box>
  );
}

const Box = styled.div`
  background: ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  border-radius: 20px 20px 20px 0;
  overflow: hidden;
`;

const Title = styled.div`
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: inherit;
  font-weight: 700;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors?.textPrimary || '#000000'};
  border-bottom: 2px solid ${({ theme }) => theme.colors?.bgWhite || '#ffffff'};
`;

const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const Item = styled.li`
  height: 38px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: inherit;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
  border-bottom: 2px solid ${({ theme }) => theme.colors?.bgWhite || '#ffffff'};
`;
