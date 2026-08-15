'use client';
import '../styles/globals.css';
import { Header } from './HeaderContext';
import { useTitle } from './TitleContext';

export default function MainLayout({ children }) {
  const { title } = useTitle();
  return (
    <div className="grid-container">
      <div className="border">
        <header className="header">
          <Header title={title} />
        </header>
        <div className="content">
          <h1 className="title">{title}</h1>
          <main className="main-content">{children}</main>
        </div>
      </div>
    </div>
  );
}
