import Header from '../components/Header';
import { Hero } from '../components/Hero';
import { AuthForm } from '../components/AuthForm';

interface HomePageProps {
  onLogin: (email: string) => void;
}

export default function HomePage({ onLogin }: HomePageProps) {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <AuthForm onLogin={onLogin} />
      </main>
    </div>
  );
}
