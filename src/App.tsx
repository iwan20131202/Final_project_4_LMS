import { useState, useEffect } from 'react';
import { createGlobalStyle } from 'styled-components';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import ReportsPage from './pages/ReportsPage';

const GlobalStyle = createGlobalStyle`
  html,
  body {
    margin: 0;
    padding: 0;
    width: 100%;
    overflow-x: hidden;
    overflow-y: auto;
    background-color: #ffffff;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  html::-webkit-scrollbar,
  body::-webkit-scrollbar {
    display: none;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`;

export interface UserData {
  email: string;
  name: string;
}

const SESSION_KEY = 'investiq_user';

export function App() {
  const [user, setUser] = useState<UserData | null>(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isReportsOpen, setIsReportsOpen] = useState(false);

  const handleLogin = (email: string) => {
    const rawName = email.split('@')[0];
    const formattedName = rawName
      ? rawName.charAt(0).toUpperCase() + rawName.slice(1)
      : 'User Name';

    const userData: UserData = { email, name: formattedName };
    localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setIsReportsOpen(false);
  };

  useEffect(() => {
    const syncStorage = () => {
      try {
        const saved = localStorage.getItem(SESSION_KEY);
        setUser(saved ? JSON.parse(saved) : null);
      } catch {
        setUser(null);
      }
    };
    window.addEventListener('storage', syncStorage);
    return () => window.removeEventListener('storage', syncStorage);
  }, []);

  return (
    <>
      <GlobalStyle />
      {!user ? (
        <HomePage onLogin={handleLogin} />
      ) : isReportsOpen ? (
        <ReportsPage
          user={user}
          onLogout={handleLogout}
          onBack={() => setIsReportsOpen(false)}
        />
      ) : (
        <DashboardPage
          user={user}
          onLogout={handleLogout}
          onOpenReports={() => setIsReportsOpen(true)}
        />
      )}
    </>
  );
}

export default App;
