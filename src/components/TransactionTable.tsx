import styled from 'styled-components';
import deleteIcon from '../assets/delete 2.svg';
import type { Transaction } from '../pages/DashboardPage';

interface TransactionTableProps {
  items: Transaction[];
  onDeleteClick: (tx: Transaction) => void;
}

const formatDate = (isoDate: string) => {
  const [y, m, d] = isoDate.split('-');
  return y && m && d ? `${d}.${m}.${y}` : isoDate;
};

export default function TransactionTable({
  items = [],
  onDeleteClick,
}: TransactionTableProps) {
  const emptyRows = Math.max(0, 9 - items.length);

  return (
    <Wrapper>
      <Table>
        <thead>
          <tr>
            <th>ДАТА</th>
            <th>ОПИС</th>
            <th>КАТЕГОРІЯ</th>
            <th>СУМА</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((tx) => (
            <tr key={tx.id}>
              <td>{formatDate(tx.date)}</td>
              <td>{tx.description}</td>
              <td>{tx.category}</td>
              <AmountCell $isExpense={tx.type === 'expense'}>
                {tx.type === 'expense'
                  ? `- ${tx.amount.toFixed(2)} грн.`
                  : `${tx.amount.toFixed(2)} грн.`}
              </AmountCell>
              <td>
                <DeleteBtn
                  type="button"
                  onClick={() => onDeleteClick(tx)}
                  title="Видалити"
                >
                  <img src={deleteIcon} alt="Видалити" />
                </DeleteBtn>
              </td>
            </tr>
          ))}
          {Array.from({ length: emptyRows }).map((_, idx) => (
            <tr key={`empty-${idx}`}>
              <td>&nbsp;</td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
  border: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  border-radius: 16px 16px 0 0;
  overflow: hidden;
  background: ${({ theme }) => theme.colors?.bgWhite || '#ffffff'};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: inherit;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};

  thead {
    display: table;
    width: 100%;
    table-layout: fixed;
    background: ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
    height: 38px;
    color: ${({ theme }) => theme.colors?.textPrimary || '#000000'};
    font-weight: 700;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    text-align: left;
  }

  tbody {
    display: block;
    max-height: 360px;
    overflow-y: auto;
    overflow-x: hidden;

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
    }

    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors?.accentOrange || '#ff751d'};
      border-radius: 3px;
    }
  }

  tbody tr {
    display: table;
    width: 100%;
    table-layout: fixed;
  }

  th,
  td {
    padding: 0 18px;
    height: 40px;
    border-bottom: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  th:nth-child(1),
  td:nth-child(1) {
    width: 18%;
  }

  th:nth-child(2),
  td:nth-child(2) {
    width: 32%;
  }

  th:nth-child(3),
  td:nth-child(3) {
    width: 24%;
  }

  th:nth-child(4),
  td:nth-child(4) {
    width: 18%;
    text-align: right;
  }

  th:nth-child(5),
  td:nth-child(5) {
    width: 8%;
    text-align: center;
    padding: 0 8px;
  }
`;

const AmountCell = styled.td<{ $isExpense: boolean }>`
  font-weight: 700;
  letter-spacing: 0.04em;
  color: ${({ $isExpense }) => ($isExpense ? '#E7192E' : '#407946')};
`;

const DeleteBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  }
`;
