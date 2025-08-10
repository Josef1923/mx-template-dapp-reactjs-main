import React from 'react';
import { Footer } from './Footer';
import { Header } from './Header';

export const Layout = ({ children }) => {
  return (
    <div className='flex min-h-screen flex-col bg-cat bg-cover bg-center'>
      <Header />
      <main className='flex flex-grow items-stretch p-6 pl-24'>{children}</main>
      <Footer />
    </div>
  );
};
