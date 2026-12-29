import { useState } from 'react';
import type { FormEvent } from 'react';
import styled from 'styled-components';

interface AuthFormProps {
  onLogin: (email: string) => void;
}

interface StoredAccount {
  email: string;
  password: string;
}

const Card = styled.div`
  position: relative;
  z-index: 2;
  width: calc(100% - 20px);
  max-width: 435px;
  margin: -87px auto 0;
  padding: 36px 24px 56px;
  background-color: ${({ theme }) => theme.colors.bgWhite};
  border-radius: 30px;
  box-shadow: 0 20px 50px rgba(82, 85, 95, 0.12);

  @media (min-width: 768px) {
    margin-top: -285px;
    padding: 76px 86px 76px;
    border-radius: 40px;
  }

  @media (min-width: 1280px) {
    margin: -409px 111px 0 auto;
  }
`;

const Text = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.4;
  letter-spacing: 0.04em;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (min-width: 768px) {
    font-size: 13px;
    text-align: left;
  }
`;

const Form = styled.form`
  margin-top: 28px;
`;

const Label = styled.label`
  display: block;
  margin-top: 20px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textPrimary};

  &:first-of-type {
    margin-top: 0;
  }
`;

const Input = styled.input<{ $hasError?: boolean }>`
  display: block;
  width: 100%;
  height: 52px;
  margin-top: 10px;
  padding: 0 20px;
  border: 1px solid ${({ $hasError }) => ($hasError ? '#e7192e' : 'transparent')};
  border-radius: 26px;
  outline: none;
  background-color: ${({ theme }) => theme.colors.bgInput};
  font: 400 15px/1 'Roboto', sans-serif;
  color: ${({ theme }) => theme.colors.textPrimary};
  transition: border-color 0.2s;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  &:focus {
    border-color: ${({ theme, $hasError }) =>
      $hasError ? '#e7192e' : theme.colors.accentOrange};
  }
`;

const ErrorText = styled.p`
  margin: 12px 0 0 12px;
  font-size: 12px;
  color: #e7192e;
`;

const Buttons = styled.div`
  display: flex;
  gap: 16px;
  margin: 40px -8px 0;

  @media (min-width: 768px) {
    margin: 36px 0 0;
    gap: 12px;
  }
`;

const Button = styled.button<{ $primary?: boolean }>`
  flex: 1;
  height: 44px;
  border: none;
  border-radius: 22px;
  font: 700 14px/1 'Roboto', sans-serif;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.2s, box-shadow 0.2s;

  background-color: ${({ theme, $primary }) =>
    $primary ? theme.colors.accentOrange : theme.colors.bgMain};
  color: ${({ theme, $primary }) =>
    $primary ? theme.colors.textWhite : theme.colors.textSecondary};
  box-shadow: ${({ $primary }) =>
    $primary
      ? '0 6px 14px rgba(255, 117, 29, 0.35)'
      : '0 4px 10px rgba(82, 85, 95, 0.12)'};

  &:hover {
    background-color: ${({ theme, $primary }) =>
      $primary ? theme.colors.accentOrangeHover : theme.colors.borderLight};
  }

  @media (min-width: 768px) {
    height: 44px;
    font-size: 12px;
  }
`;

const USERS_KEY = 'investiq_users';

export const AuthForm = ({ onLogin }: AuthFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const getUsers = (): StoredAccount[] => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError('Введіть електронну пошту та пароль');
      return;
    }

    const users = getUsers();
    const validUser = users.find(
      (u) => u.email === normalizedEmail && u.password === password
    );

    if (!validUser) {
      setError('Невірна електронна пошта або пароль');
      return;
    }

    setError('');
    onLogin(normalizedEmail);
  };

  const handleRegister = () => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      setError('Введіть коректну електронну пошту');
      return;
    }

    if (password.length < 4) {
      setError('Пароль має містити мінімум 4 символи');
      return;
    }

    const users = getUsers();
    const exists = users.some((u) => u.email === normalizedEmail);

    if (exists) {
      setError('Така електронна пошта вже зареєстрована');
      return;
    }

    setError('');
    const updatedUsers = [...users, { email: normalizedEmail, password }];
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
    onLogin(normalizedEmail);
  };

  return (
    <Card>
      <Text>Увійти за допомогою ел. пошти та паролю після реєстрації</Text>

      <Form onSubmit={handleLogin} noValidate>
        <Label htmlFor="email">
          {error && <span style={{ color: '#e7192e' }}>* </span>}
          Електронна пошта:
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="your@email.com"
          value={email}
          $hasError={Boolean(error)}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
          }}
        />

        <Label htmlFor="password">
          {error && <span style={{ color: '#e7192e' }}>* </span>}
          Пароль:
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Пароль"
          value={password}
          $hasError={Boolean(error)}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error) setError('');
          }}
        />

        {error && <ErrorText>{error}</ErrorText>}

        <Buttons>
          <Button type="submit" $primary>
            Увійти
          </Button>
          <Button type="button" onClick={handleRegister}>
            Реєстрація
          </Button>
        </Buttons>
      </Form>
    </Card>
  );
};
