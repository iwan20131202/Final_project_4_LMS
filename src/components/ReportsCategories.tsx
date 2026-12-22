import styled from 'styled-components';

interface ReportsCategoriesProps {
  activeTab: 'expense' | 'income';
  selectedCategory: string;
  categoryTotals: Record<string, number>;
  onToggleType: () => void;
  onSelectCategory: (categoryName: string) => void;
}

const EXPENSE_CATEGORIES = [
  { name: 'Продукти', label: 'ПРОДУКТИ', icon: '🛒' },
  { name: 'Алкоголь', label: 'АЛКОГОЛЬ', icon: '🍸' },
  { name: 'Розваги', label: 'РОЗВАГИ', icon: '🪁' },
  { name: 'Здоров’я', label: 'ЗДОРОВ’Я', icon: '🫶' },
  { name: 'Транспорт', label: 'ТРАНСПОРТ', icon: '🚗' },
  { name: 'Все для дому', label: 'ВСЕ ДЛЯ ДОМУ', icon: '🛋️' },
  { name: 'Техніка', label: 'ТЕХНІКА', icon: '🛠️' },
  { name: 'Комуналка, зв’язок', label: 'КОМУНАЛКА, ЗВ’ЯЗОК', icon: '🧾' },
  { name: 'Спорт, хобі', label: 'СПОРТ, ХОБІ', icon: '🏺' },
  { name: 'Освіта', label: 'НАВЧАННЯ', icon: '📖' },
  { name: 'Інше', label: 'ІНШЕ', icon: '🛸' },
];

const INCOME_CATEGORIES = [
  { name: 'ЗП', label: 'ЗП', icon: '💰' },
  { name: 'Дод. дохід', label: 'ДОД. ДОХІД', icon: '💵' },
];

const formatMoney = (value: number) =>
  value.toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(',', '.');

export default function ReportsCategories({
  activeTab,
  selectedCategory,
  categoryTotals,
  onToggleType,
  onSelectCategory,
}: ReportsCategoriesProps) {
  const categoriesList = activeTab === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  return (
    <CategoriesCard>
      <TypeSwitcher>
        <NavArrow type="button" onClick={onToggleType}>‹</NavArrow>
        <TypeTitle>{activeTab === 'expense' ? 'ВИТРАТИ' : 'ДОХІД'}</TypeTitle>
        <NavArrow type="button" onClick={onToggleType}>›</NavArrow>
      </TypeSwitcher>

      <CategoriesGrid>
        {categoriesList.map((cat) => {
          const sum = categoryTotals[cat.name] || 0;
          const isActive = selectedCategory === cat.name;
          return (
            <CategoryItem key={cat.name} onClick={() => onSelectCategory(cat.name)}>
              <CategorySum>{formatMoney(sum)}</CategorySum>
              <IconWrapper $active={isActive}>
                <span>{cat.icon}</span>
              </IconWrapper>
              <CategoryLabel>{cat.label}</CategoryLabel>
            </CategoryItem>
          );
        })}
      </CategoriesGrid>
    </CategoriesCard>
  );
}

const CategoriesCard = styled.div`background: #ffffff; border-radius: 30px; padding: 20px 10px; @media (min-width: 768px) { box-shadow: 0px 10px 60px rgba(170, 178, 197, 0.2); padding: 24px 40px 40px; }`;
const TypeSwitcher = styled.div`display: flex; align-items: center; justify-content: center; gap: 16px; margin-bottom: 24px;`;
const TypeTitle = styled.h2`margin: 0; min-width: 90px; text-align: center; font-size: 14px; font-weight: 700; letter-spacing: 0.02em; color: #000000;`;
const NavArrow = styled.button`border: none; background: transparent; color: #ff751d; font-size: 22px; font-weight: 700; line-height: 1; cursor: pointer; padding: 0 4px; &:hover { opacity: 0.75; }`;
const CategoriesGrid = styled.div`display: flex; flex-wrap: wrap; justify-content: center; row-gap: 28px; column-gap: 12px; max-width: 660px; margin: 0 auto; @media (min-width: 768px) { column-gap: 24px; }`;
const CategoryItem = styled.div`display: flex; flex-direction: column; align-items: center; width: 90px; cursor: pointer; padding-bottom: 12px; border-bottom: 1px solid #e0e5eb; @media (min-width: 768px) { border-bottom: none; padding-bottom: 0; }`;
const CategorySum = styled.span`font-size: 12px; color: #52555f; margin-bottom: 8px;`;
const IconWrapper = styled.div<{ $active: boolean }>`position: relative; display: flex; align-items: center; justify-content: center; width: 58px; height: 58px; margin-bottom: 8px; font-size: 36px; &::before { content: ''; position: absolute; width: 59px; height: 46px; border-radius: 20px; background: ${({ $active }) => ($active ? '#ffdac0' : '#f5f6fb')}; z-index: 0; transition: background 0.2s ease; } span { position: relative; z-index: 1; }`;
const CategoryLabel = styled.span`text-align: center; font-size: 12px; line-height: 1.2; letter-spacing: 0.02em; color: #52555f;`;
