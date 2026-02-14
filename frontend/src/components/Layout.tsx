import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export function Layout() {
  return (
    <div className="app">
      <Header />
      <main className="main-wrap">
        <Outlet />
      </main>
    </div>
  );
}
