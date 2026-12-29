import { useState, useMemo } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import ConfirmModal from '../components/ConfirmModal';
import ReportsTopBar from '../components/ReportsTopBar';
import ReportsSummary from '../components/ReportsSummary';
import ReportsCategories from '../components/ReportsCategories';
import ReportsChart from '../components/ReportsChart';
import type { UserData } from '../App';
import type { Transaction } from './DashboardPage';

interface ReportsPageProps {
  user: UserData;
  onLogout: () => void;
  onBack: () => void;
}

export default function ReportsPage({ user, onLogout, onBack }: ReportsPageProps) {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [activeTab, setActiveTab] = useState<'expense' | 'income'>('expense');
  const [selectedCategory, setSelectedCategory] = useState<string>('Продукти');
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [balance, setBalance] = useState<number>(() => {
    const saved = localStorage.getItem(`investiq_balance_${user.email}`);
    return saved ? Number(saved) : 0;
  });

  const transactions: Transaction[] = useMemo(() => {
    try {
      const saved = localStorage.getItem(`investiq_tx_${user.email}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }, [user.email]);

  const monthTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const d = new Date(tx.date);
      return (
        d.getMonth() === currentDate.getMonth() &&
        d.getFullYear() === currentDate.getFullYear()
      );
    });
  }, [transactions, currentDate]);

  const totalExpense = useMemo(
    () =>
      monthTransactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0),
    [monthTransactions]
  );

  const totalIncome = useMemo(
    () =>
      monthTransactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0),
    [monthTransactions]
  );

  const categoryTotals = useMemo(() => {
    const map: Record<string, number> = {};
    monthTransactions
      .filter((t) => t.type === activeTab)
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return map;
  }, [monthTransactions, activeTab]);

  const categoryTx = useMemo(
    () => monthTransactions.filter((t) => t.type === activeTab && t.category === selectedCategory),
    [monthTransactions, activeTab, selectedCategory]
  );

  const handleConfirmBalance = (newBalance: number) => {
    setBalance(newBalance);
    localStorage.setItem(`investiq_balance_${user.email}`, String(newBalance));
  };

  const handlePrevMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleToggleType = () => {
    const nextTab = activeTab === 'expense' ? 'income' : 'expense';
    setActiveTab(nextTab);
    setSelectedCategory(nextTab === 'expense' ? 'Продукти' : 'ЗП');
  };

  return (
    <Wrapper>
      <Header user={user} onLogoutClick={() => setShowLogoutModal(true)} />
      <BgShape />

      <Container>
        <ReportsTopBar
          balance={balance}
          currentDate={currentDate}
          onBack={onBack}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onConfirmBalance={handleConfirmBalance}
        />

        <ReportsSummary totalExpense={totalExpense} totalIncome={totalIncome} />

        <ReportsCategories
          activeTab={activeTab}
          selectedCategory={selectedCategory}
          categoryTotals={categoryTotals}
          onToggleType={handleToggleType}
          onSelectCategory={setSelectedCategory}
        />

        <ReportsChart items={categoryTx} />
      </Container>

      {showLogoutModal && (
        <ConfirmModal
          text="Ви дійсно хочете вийти?"
          onConfirm={onLogout}
          onCancel={() => setShowLogoutModal(false)}
        />
      )}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors?.bgWhite || '#ffffff'};
  position: relative;
`;

const BgShape = styled.div`
  position: absolute;
  top: 56px;
  inset-inline: 0;
  height: 290px;
  background: ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  border-bottom-left-radius: 60px;

  @media (min-width: 768px) {
    height: 526px;
    border-bottom-left-radius: 110px;
  }
`;

const Container = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1098px;
  margin: 0 auto;
  padding: 20px 16px 60px;

  @media (min-width: 768px) {
    padding: 40px 32px 60px;
  }
`;
