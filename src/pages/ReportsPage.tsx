import { useState, useMemo } from 'react';
import styled from 'styled-components';
import Header from '../components/Header';
import ConfirmModal from '../components/ConfirmModal';
import ReportsTopBar from '../components/ReportsTopBar';
import ReportsSummary from '../components/ReportsSummary';
import ReportsCategories from '../components/ReportsCategories';
import type { UserData } from '../App';
import type { Transaction } from './DashboardPage';

interface Props {
  user: UserData;
  onLogout: () => void;
  onBack: () => void;
}

export default function ReportsPage({ user, onLogout, onBack }: Props) {
  const balKey = `investiq_balance_${user.email}`;
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [activeTab, setActiveTab] = useState<'expense' | 'income'>('expense');
  const [selectedCategory, setSelectedCategory] = useState('Продукти');
  const [showLogout, setShowLogout] = useState(false);
  const [balance, setBalance] = useState<number>(() => Number(localStorage.getItem(balKey)) || 0);

  const transactions: Transaction[] = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem(`investiq_tx_${user.email}`) || '[]');
    } catch {
      return [];
    }
  }, [user.email]);

  const monthTx = useMemo(
    () =>
      transactions.filter((tx) => {
        const d = new Date(tx.date);
        return d.getMonth() === currentDate.getMonth() && d.getFullYear() === currentDate.getFullYear();
      }),
    [transactions, currentDate]
  );

  const sumByType = (type: 'expense' | 'income') =>
    monthTx.filter((t) => t.type === type).reduce((sum, t) => sum + t.amount, 0);

  const categoryTotals = useMemo(() => {
    const map: Record<string, number> = {};
    monthTx
      .filter((t) => t.type === activeTab)
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return map;
  }, [monthTx, activeTab]);

  const shiftMonth = (delta: number) =>
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));

  const toggleType = () => {
    const next = activeTab === 'expense' ? 'income' : 'expense';
    setActiveTab(next);
    setSelectedCategory(next === 'expense' ? 'Продукти' : 'ЗП');
  };

  return (
    <Wrapper>
      <Header user={user} onLogoutClick={() => setShowLogout(true)} />
      <BgShape />
      <Container>
        <ReportsTopBar
          balance={balance}
          currentDate={currentDate}
          onBack={onBack}
          onPrevMonth={() => shiftMonth(-1)}
          onNextMonth={() => shiftMonth(1)}
          onConfirmBalance={(val) => {
            setBalance(val);
            localStorage.setItem(balKey, String(val));
          }}
        />
        <ReportsSummary totalExpense={sumByType('expense')} totalIncome={sumByType('income')} />
        <ReportsCategories
          activeTab={activeTab}
          selectedCategory={selectedCategory}
          categoryTotals={categoryTotals}
          onToggleType={toggleType}
          onSelectCategory={setSelectedCategory}
        />
      </Container>
      {showLogout && (
        <ConfirmModal
          text="Ви дійсно хочете вийти?"
          onConfirm={onLogout}
          onCancel={() => setShowLogout(false)}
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
  height: 290px;
  background: ${({ theme }) => theme.colors.bgMain};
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
