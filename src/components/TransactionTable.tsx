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
  items,
  onDeleteClick,
}: TransactionTableProps) {
  const emptyRows = Math.max(0, 7 - items.length);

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
  border: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  border-radius: 16px 16px 0 0;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};

  thead {
    background: ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
    height: 38px;
    color: ${({ theme }) => theme.colors?.textPrimary || '#000000'};
    font-weight: 700;
    text-align: left;
  }

  th,
  td {
    padding: 0 18px;і
    height: 40px;
    border-bottom: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  }
`;

const AmountCell = styled.td<{ $isExpense: boolean }>`
  font-weight: 700;
  color: ${({ $isExpense }) => ($isExpense ? '#E7192E' : '#407946')};
`;

const DeleteBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
`;
