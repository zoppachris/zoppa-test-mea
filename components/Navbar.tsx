'use client';

import React from 'react';
import styles from '@/styles/Navbar.module.css';
import Image from 'next/image';
import { useStorage } from '@/context/useStorage';

const Navbar: React.FC = () => {
  const { user } = useStorage();

  return (
    <header className={styles.headerNav}>
      <nav>
        <div>
          <Image
            alt="logo-mea"
            src={`https://www.meagency.co.id/wp-content/uploads/2023/05/MEA-Digital-Agency.png`}
            width={50}
            height={50}
          />
        </div>
        <div className={styles.profileWrapper}>
          <Image
            alt="profile-picture"
            src={
              user?.profile_picture ||
              'https://www.shutterstock.com/shutterstock/photos/2470054311/display_1500/stock-vector-avatar-gender-neutral-silhouette-vector-illustration-profile-picture-no-image-for-social-media-2470054311.jpg'
            }
            width={50}
            height={50}
            className="profilImage"
          />
          <span>Halo, {user?.name}</span>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
