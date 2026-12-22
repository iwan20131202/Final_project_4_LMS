import styled from 'styled-components';
import type { UserData } from '../App';

interface HeaderProps {
  user?: UserData | null;
  onLogoutClick?: () => void;
}

const HeaderWrapper = styled.header`
  height: 56px;
  padding: 0 20px;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);

  @media (min-width: 768px) {
    padding: 0 32px;
  }
`;

const Logo = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 31px;
  padding-left: 14px;
  font-weight: 900;
  font-size: 16px;
  letter-spacing: 0.05em;
  color: #000000;
  user-select: none;

  /* Задний светло-оранжевый квадрат */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 26px;
    height: 26px;
    border-radius: 7px;
    background-color: #fde3d2;
    z-index: 1;
  }

  /* Передний ярко-оранжевый квадрат */
  &::after {
    content: '';
    position: absolute;
    top: 5px;
    left: 5px;
    width: 26px;
    height: 26px;
    border-radius: 7px;
    background-color: #ff751d;
    z-index: 2;
  }

  span {
    position: relative;
    z-index: 3;
    line-height: 1;
    margin-top: 3px;
  }
`;

const UserBar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: #52555f;
`;

const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f5f6fa;
  color: #52555f;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  text-transform: uppercase;
`;

const UserName = styled.span`
  display: none;
  padding-right: 12px;
  border-right: 1px solid #e0e5eb;

  @media (min-width: 768px) {
    display: inline;
  }
`;

const LogoutBtn = styled.button`
  background: none;
  border: none;
  color: #52555f;
  cursor: pointer;
  font-size: 12px;
  text-decoration: underline;
  display: flex;
  align-items: center;
  gap: 6px;

  &:hover {
    color: #fd6f17ff;
  }
`;

export default function Header({ user, onLogoutClick }: HeaderProps) {
  return (
    <HeaderWrapper>
      <Logo>
        <span>INVESTIQ</span>
      </Logo>

      {user && (
        <UserBar>
          <Avatar>{user.name.charAt(0)}</Avatar>
          <UserName>{user.name}</UserName>
          <LogoutBtn type="button" onClick={onLogoutClick}>
            Вийти
          </LogoutBtn>
        </UserBar>
      )}
    </HeaderWrapper>
  );
}
