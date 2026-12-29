import { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import BalanceBar from '../components/BalanceBar';
import TransactionForm from '../components/TransactionForm';
import TransactionTable from '../components/TransactionTable';
import SummaryBox from '../components/SummaryBox';
import ConfirmModal from '../components/ConfirmModal';
import type { UserData } from '../App';

export interface Transaction {
  id: string;
  type: 'expense' | 'income';
  date: string;
  description: string;
  category: string;
  amount: number;
}

interface DashboardPageProps {
  user: UserData;
  onLogout: () => void;
  onOpenReports: () => void;
}

export default function DashboardPage({ user, onLogout, onOpenReports }: DashboardPageProps) {
  const [balance, setBalance] = useState<number>(() => {
    const saved = localStorage.getItem(`investiq_balance_${user.email}`);
    return saved ? Number(saved) : 0;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(`investiq_tx_${user.email}`);
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState<'expense' | 'income'>('expense');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Transaction | null>(null);

  useEffect(() => {
    localStorage.setItem(`investiq_balance_${user.email}`, String(balance));
  }, [balance, user.email]);

  useEffect(() => {
    localStorage.setItem(`investiq_tx_${user.email}`, JSON.stringify(transactions));
  }, [transactions, user.email]);

  const handleAdd = (tx: Omit<Transaction, 'id' | 'type'>) => {
    const newTx: Transaction = { ...tx, id: Date.now().toString(), type: activeTab };
    setTransactions((prev) => [newTx, ...prev]);
    setBalance((prev) => (activeTab === 'expense' ? prev - tx.amount : prev + tx.amount));
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setTransactions((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setBalance((prev) =>
      deleteTarget.type === 'expense'
        ? prev + deleteTarget.amount
        : prev - deleteTarget.amount
    );
    setDeleteTarget(null);
  };

  const filteredTx = transactions.filter((t) => t.type === activeTab);

  return (
    <Wrapper>
      <Header user={user} onLogoutClick={() => setShowLogoutModal(true)} />
      <BgShape />

      <Container>
        <BalanceBar
          balance={balance}
          hasTransactions={transactions.length > 0}
          onConfirmBalance={setBalance}
          onOpenReports={onOpenReports}
        />

        <Tabs>
          <Tab $active={activeTab === 'expense'} onClick={() => setActiveTab('expense')}>
            ВИТРАТИ
          </Tab>
          <Tab $active={activeTab === 'income'} onClick={() => setActiveTab('income')}>
            ДОХІД
          </Tab>
        </Tabs>

        <Card>
          <TransactionForm type={activeTab} onAdd={handleAdd} />
          <Grid>
            <TransactionTable items={filteredTx} onDeleteClick={setDeleteTarget} />
            <SummaryBox items={filteredTx} />
          </Grid>
        </Card>
      </Container>

      {showLogoutModal && (
        <ConfirmModal
          text="Ви дійсно хочете вийти?"
          onConfirm={onLogout}
          onCancel={() => setShowLogoutModal(false)}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          text="Ви впевнені?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.bgWhite};
  position: relative;
`;

const BgShape = styled.div`
  position: absolute;
  top: 56px;
  inset-inline: 0;
  height: 526px;
  background: ${({ theme }) => theme.colors.bgMain};
  border-bottom-left-radius: 110px;
`;

const Container = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1098px;
  margin: 0 auto;
  padding: 32px 16px 60px;
`;

const Tabs = styled.div`
  display: flex;
`;

const Tab = styled.button<{ $active: boolean }>`
  width: 138px;
  height: 40px;
  border: none;
  border-radius: 20px 20px 0 0;
  font-family: inherit;
  font-weight: 700;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  cursor: pointer;
  background: ${({ theme, $active }) => ($active ? theme.colors.bgWhite : '#FAFBFD')};
  color: ${({ theme, $active }) => ($active ? theme.colors.accentOrange : theme.colors.textPrimary)};
`;

const Card = styled.div`
  background: ${({ theme }) => theme.colors.bgWhite};
  border-radius: 0 30px 30px 30px;
  box-shadow: 0 10px 60px rgba(170, 178, 197, 0.2);
  padding: 32px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 213px;
    align-items: start;
  }
`;
