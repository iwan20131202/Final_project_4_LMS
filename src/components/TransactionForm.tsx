import { useState, useEffect, useRef } from 'react';
import type { FormEvent } from 'react';
import styled from 'styled-components';
import calendarIcon from '../assets/calendar.svg';
import calculatorIcon from '../assets/calculator.svg';
import type { Transaction } from '../pages/DashboardPage';

interface TransactionFormProps {
  type: 'expense' | 'income';
  onAdd: (tx: Omit<Transaction, 'id' | 'type'>) => void;
}

const EXPENSE_CATEGORIES = [
  'Транспорт',
  'Продукти',
  'Здоров’я',
  'Алкоголь',
  'Розваги',
  'Все для дому',
  'Техніка',
  'Комуналка, зв’язок',
  'Спорт, хобі',
  'Навчання',
  'Інше',
];

const INCOME_CATEGORIES = ['ЗП', 'Дод. дохід'];

const ChevronIcon = ({ $isOpen }: { $isOpen: boolean }) => (
  <svg
    width="12"
    height="8"
    viewBox="0 0 12 8"
    fill="none"
    style={{
      transform: $isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 0.2s ease',
      flexShrink: 0,
    }}
  >
    <path
      d="M1 1.5L6 6.5L11 1.5"
      stroke="#C7CCDC"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function TransactionForm({ type, onAdd }: TransactionFormProps) {
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCategory('');
    setIsDropdownOpen(false);
  }, [type]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpenCalendar = () => {
    if (dateInputRef.current) {
      if (typeof dateInputRef.current.showPicker === 'function') {
        dateInputRef.current.showPicker();
      } else {
        dateInputRef.current.focus();
      }
    }
  };

  const handleClear = () => {
    setDescription('');
    setCategory('');
    setAmount('');
    setIsDropdownOpen(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount.replace(',', '.'));
    if (!description.trim() || !category || isNaN(numericAmount) || numericAmount <= 0) {
      return;
    }

    onAdd({
      date,
      description: description.trim(),
      category,
      amount: numericAmount,
    });

    handleClear();
  };

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const descPlaceholder = type === 'expense' ? 'Опис товару' : 'Опис прибутку';
  const catPlaceholder = type === 'expense' ? 'Категорія товару' : 'Категорія прибутку';

  return (
    <Form onSubmit={handleSubmit}>
      <DateBox onClick={handleOpenCalendar}>
        <img src={calendarIcon} alt="Дата" />
        <input
          ref={dateInputRef}
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </DateBox>

      <InputsGroup>
        <DescInput
          type="text"
          placeholder={descPlaceholder}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <SelectWrapper ref={dropdownRef}>
          <SelectTrigger
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            $hasValue={Boolean(category)}
          >
            <span>{category || catPlaceholder}</span>
            <ChevronIcon $isOpen={isDropdownOpen} />
          </SelectTrigger>

          {isDropdownOpen && (
            <DropdownList>
              {categories.map((cat) => (
                <DropdownItem
                  key={cat}
                  $isSelected={cat === category}
                  onClick={() => {
                    setCategory(cat);
                    setIsDropdownOpen(false);
                  }}
                >
                  {cat}
                </DropdownItem>
              ))}
            </DropdownList>
          )}
        </SelectWrapper>

        <AmountBox>
          <input
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <img src={calculatorIcon} alt="Калькулятор" />
        </AmountBox>
      </InputsGroup>

      <Buttons>
        <SubmitBtn type="submit">ВВЕСТИ</SubmitBtn>
        <ClearBtn type="button" onClick={handleClear}>
          ОЧИСТИТИ
        </ClearBtn>
      </Buttons>
    </Form>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 48px;

  @media (min-width: 1024px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const DateBox = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: inherit;
  font-weight: 900;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
  cursor: pointer;

  img {
    cursor: pointer;
  }

  input {
    border: none;
    background: transparent;
    font-family: inherit;
    font-weight: 900;
    font-size: 12px;
    line-height: 1.17;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
    outline: none;
    cursor: pointer;
    width: 88px;

    &::-webkit-calendar-picker-indicator {
      display: none;
      -webkit-appearance: none;
    }

    &::-webkit-inner-spin-button {
      display: none;
    }
  }
`;

const InputsGroup = styled.div`
  display: flex;
  flex-direction: column;
  border: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  border-radius: 16px;
  overflow: visible;

  @media (min-width: 768px) {
    flex-direction: row;
    height: 44px;
    border-radius: 16px 16px 16px 0;
  }
`;

const DescInput = styled.input`
  padding: 12px 18px;
  border: none;
  border-bottom: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  border-radius: 14px 14px 0 0;
  font-family: inherit;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
  outline: none;

  &::placeholder {
    color: #c7ccdc;
  }

  @media (min-width: 768px) {
    width: 240px;
    border-bottom: none;
    border-right: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
    border-radius: 14px 0 0 0;
  }
`;

const SelectWrapper = styled.div`
  position: relative;
  border-bottom: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};

  @media (min-width: 768px) {
    width: 170px;
    border-bottom: none;
    border-right: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  }
`;

const SelectTrigger = styled.button<{ $hasValue: boolean }>`
  width: 100%;
  height: 40px;
  padding: 0 16px;
  border: none;
  background: ${({ theme }) => theme.colors?.bgWhite || '#ffffff'};
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: inherit;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  color: ${({ $hasValue, theme }) =>
    $hasValue ? theme.colors?.textSecondary || '#52555f' : '#c7ccdc'};
  cursor: pointer;
  outline: none;
`;

const DropdownList = styled.ul`
  position: absolute;
  top: calc(100% + 2px);
  left: -2px;
  width: calc(100% + 4px);
  margin: 0;
  padding: 0;
  list-style: none;
  background: ${({ theme }) => theme.colors?.bgWhite || '#ffffff'};
  border: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  box-shadow: 0px 3px 4px rgba(170, 178, 197, 0.4);
  z-index: 100;
`;

const DropdownItem = styled.li<{ $isSelected: boolean }>`
  padding: 10px 16px;
  font-family: inherit;
  font-weight: 400;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  color: ${({ $isSelected, theme }) =>
    $isSelected ? theme.colors?.textSecondary || '#52555f' : '#c7ccdc'};
  background: ${({ $isSelected, theme }) =>
    $isSelected ? theme.colors?.bgMain || '#f5f6fb' : theme.colors?.bgWhite || '#ffffff'};
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
    color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
  }
`;

const AmountBox = styled.div`
  display: flex;
  align-items: center;
  padding: 10px 14px;
  gap: 8px;
  border-radius: 0 0 14px 14px;

  @media (min-width: 768px) {
    border-radius: 0 14px 14px 0;
  }

  input {
    width: 70px;
    border: none;
    text-align: right;
    font-family: inherit;
    font-weight: 400;
    font-size: 12px;
    line-height: 1.17;
    letter-spacing: 0.02em;
    color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
    outline: none;

    &::placeholder {
      color: #c7ccdc;
    }
  }
`;

const Buttons = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
`;

const SubmitBtn = styled.button`
  width: 125px;
  height: 44px;
  border: none;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors?.accentOrange || '#ff751d'};
  color: ${({ theme }) => theme.colors?.textWhite || '#ffffff'};
  font-family: inherit;
  font-weight: 700;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors?.accentOrangeHover || '#e56310'};
  }
`;

const ClearBtn = styled.button`
  width: 125px;
  height: 44px;
  border: 2px solid ${({ theme }) => theme.colors?.bgMain || '#f5f6fb'};
  border-radius: 16px;
  background: ${({ theme }) => theme.colors?.bgWhite || '#ffffff'};
  color: ${({ theme }) => theme.colors?.textSecondary || '#52555f'};
  font-family: inherit;
  font-weight: 700;
  font-size: 12px;
  line-height: 1.17;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors?.accentOrange || '#ff751d'};
  }
`;
