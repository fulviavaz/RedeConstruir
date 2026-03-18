import { Outlet } from 'react-router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CursorGlow } from './components/CursorGlow';

export function Layout() {
  return (
    <>
      <CursorGlow />
      <Header />
      <Outlet />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
}