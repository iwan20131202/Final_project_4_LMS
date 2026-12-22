import { useState, useEffect, type FormEvent } from 'react';
import styled from 'styled-components';
import calendarIcon from '../assets/calendar.svg';
import calculatorIcon from '../assets/calculator.svg';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../utils';
import type { Transaction } from '../pages/DashboardPage';

interface Props {
  type: 'expense' | 'income';
  onAdd: (tx: Omit<Transaction, 'id' | 'type'>) => void;
}

export default function TransactionForm({ type, onAdd }: Props) {
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => setCategory(''), [type]);

  const handleClear = () => {
    setDescription('');
    setCategory('');
    setAmount('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount.replace(',', '.'));
    if (!description.trim() || !category || isNaN(num) || num <= 0) return;
    onAdd({ date, description: description.trim(), category, amount: num });
    handleClear();
  };

  const list = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  return (
    <Form onSubmit={handleSubmit}>
      <DateBox>
        <img src={calendarIcon} alt="Дата" />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
      </DateBox>

      <InputsGroup>
        <DescInput placeholder="Опис товару" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <CategorySelect value={category} onChange={(e) => setCategory(e.target.value)} required>
          <option value="" disabled>Категорія товару</option>
          {list.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
        </CategorySelect>
        <AmountBox>
          <input type="number" step="0.01" min="0.01" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} required />
          <img src={calculatorIcon} alt="Калькулятор" />
        </AmountBox>
      </InputsGroup>

      <Buttons>
        <Btn type="submit" $primary>ВВЕСТИ</Btn>
        <Btn type="button" onClick={handleClear}>ОЧИСТИТИ</Btn>
      </Buttons>
    </Form>
  );
}

const Form = styled.form`display: flex; flex-direction: column; gap: 20px; margin-bottom: 48px; @media (min-width: 1024px) { flex-direction: row; align-items: center; justify-content: space-between; }`;
const DateBox = styled.label`display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 12px; color: ${({ theme }) => theme.colors.textSecondary}; input { border: none; background: transparent; font: inherit; color: inherit; outline: none; }`;
const InputsGroup = styled.div`display: flex; flex-direction: column; border: 2px solid ${({ theme }) => theme.colors.bgMain}; border-radius: 16px; overflow: hidden; @media (min-width: 768px) { flex-direction: row; height: 44px; border-radius: 16px 16px 16px 0; }`;
const DescInput = styled.input`padding: 12px 18px; border: none; border-bottom: 2px solid ${({ theme }) => theme.colors.bgMain}; font-size: 12px; outline: none; @media (min-width: 768px) { width: 240px; border-bottom: none; border-right: 2px solid ${({ theme }) => theme.colors.bgMain}; }`;
const CategorySelect = styled.select`padding: 12px 16px; border: none; border-bottom: 2px solid ${({ theme }) => theme.colors.bgMain}; font-size: 12px; color: ${({ theme }) => theme.colors.textSecondary}; background: #fff; outline: none; @media (min-width: 768px) { width: 170px; border-bottom: none; border-right: 2px solid ${({ theme }) => theme.colors.bgMain}; }`;
const AmountBox = styled.div`display: flex; align-items: center; padding: 10px 14px; gap: 8px; input { width: 70px; border: none; text-align: right; font-size: 12px; outline: none; }`;
const Buttons = styled.div`display: flex; justify-content: center; gap: 16px;`;
const Btn = styled.button<{ $primary?: boolean }>`width: 125px; height: 44px; border-radius: 16px; font-weight: 700; font-size: 12px; cursor: pointer; border: ${({ theme, $primary }) => ($primary ? 'none' : `2px solid ${theme.colors.bgMain}`)}; background: ${({ theme, $primary }) => ($primary ? theme.colors.accentOrange : '#fff')}; color: ${({ theme, $primary }) => ($primary ? '#fff' : theme.colors.textSecondary)}; &:hover { background: ${({ theme, $primary }) => ($primary ? theme.colors.accentOrangeHover : '#fff')}; border-color: ${({ theme }) => theme.colors.accentOrange}; }`;
