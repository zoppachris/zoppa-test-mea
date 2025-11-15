import Navbar from '@/components/Navbar';
import React from 'react';

const LayoutProtected = ({ children }: { children: React.ReactNode }) => (
  <div id="protected">
    <Navbar />
    <main style={{ height: '100%' }}>{children}</main>
  </div>
);

export default LayoutProtected;
