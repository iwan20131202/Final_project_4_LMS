import styled from 'styled-components';
import type { Transaction } from '../pages/DashboardPage';

interface Props {
  items: Transaction[];
}

export default function ReportsChart({ items }: Props) {
  const data = Object.entries(
    items.reduce<Record<string, number>>((acc, tx) => {
      acc[tx.description] = (acc[tx.description] || 0) + tx.amount;
      return acc;
    }, {})
  )
    .map(([name, total]) => ({ name, total }))
    .sort((a, b) => b.total - a.total);

  if (data.length === 0) {
    return (
      <ChartCard>
        <EmptyText>Немає записів у цій категорії за обраний період</EmptyText>
      </ChartCard>
    );
  }

  const maxVal = Math.max(...data.map((d) => d.total), 1);

  return (
    <ChartCard>
      <DesktopChart>
        <GridLines>
          {Array.from({ length: 10 }).map((_, i) => (
            <Line key={i} />
          ))}
        </GridLines>

        <BarsRow>
          {data.map((item, idx) => {
            const percent = Math.max(8, Math.round((item.total / maxVal) * 100));
            const isPrimary = idx % 3 === 0;
            return (
              <BarCol key={item.name}>
                <BarValue>{item.total.toLocaleString('uk-UA')} грн</BarValue>
                <VerticalBar $percent={percent} $primary={isPrimary} />
                <BarLabel>{item.name}</BarLabel>
              </BarCol>
            );
          })}
        </BarsRow>
      </DesktopChart>

      <MobileChart>
        {data.map((item, idx) => {
          const percent = Math.max(8, Math.round((item.total / maxVal) * 100));
          const isPrimary = idx % 3 === 0;
          return (
            <MobileRow key={item.name}>
              <MobileHeader>
                <span>{item.name}</span>
                <span>{item.total.toLocaleString('uk-UA')} грн</span>
              </MobileHeader>
              <HorizontalBar $percent={percent} $primary={isPrimary} />
            </MobileRow>
          );
        })}
      </MobileChart>
    </ChartCard>
  );
}

const ChartCard = styled.div`
  margin-top: 24px;
  background: #ffffff;
  border-radius: 30px;
  padding: 20px;

  @media (min-width: 768px) {
    margin-top: 32px;
    box-shadow: 0 10px 60px rgba(170, 178, 197, 0.2);
    padding: 40px 40px 32px;
  }

  @media (min-width: 1024px) {
    padding: 40px 110px 32px;
  }
`;

const EmptyText = styled.p`
  margin: 24px 0;
  text-align: center;
  font-size: 13px;
  color: #a6abb9;
`;

const DesktopChart = styled.div`
  display: none;

  @media (min-width: 768px) {
    position: relative;
    display: block;
    height: 360px;
    padding-top: 28px;
  }
`;

const GridLines = styled.div`
  position: absolute;
  inset: 28px 0 36px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
`;

const Line = styled.div`
  width: 100%;
  height: 1px;
  background: #f5f6fb;
`;

const BarsRow = styled.div`
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 20px;

  @media (min-width: 1024px) {
    gap: 28px;
  }
`;

const BarCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
  width: 46px;
`;

const BarValue = styled.span`
  font-size: 11px;
  color: #52555f;
  margin-bottom: 8px;
  white-space: nowrap;
`;

const VerticalBar = styled.div<{ $percent: number; $primary: boolean }>`
  width: 38px;
  height: calc(${({ $percent }) => $percent}% - 60px);
  min-height: 12px;
  border-radius: 10px 10px 0 0;
  background: ${({ $primary }) => ($primary ? '#ff751d' : '#ffdac0')};
  transition: height 0.3s ease;
`;

const BarLabel = styled.span`
  height: 36px;
  padding-top: 10px;
  font-size: 12px;
  color: #52555f;
  text-align: center;
  line-height: 1.2;
  word-break: break-word;
`;

const MobileChart = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  border-top: 1px solid #e0e5eb;
  padding-top: 24px;

  @media (min-width: 768px) {
    display: none;
  }
`;

const MobileRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const MobileHeader = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #52555f;
`;

const HorizontalBar = styled.div<{ $percent: number; $primary: boolean }>`
  height: 15px;
  width: ${({ $percent }) => $percent}%;
  border-radius: 0 10px 10px 0;
  background: ${({ $primary }) => ($primary ? '#ff751d' : '#ffdac0')};
  transition: width 0.3s ease;
`;
