import React from 'react';
import styles from '@/styles/Right.module.css';
import FormLogin from './FormLogin';

const RightPanel: React.FC = () => (
  <main className={styles.right}>
    <div className={styles.tabWrapper}>
      <button className={`${styles.tabButton} ${styles.active}`}>Masuk</button>
      <button className={styles.tabButton}>Daftar</button>
    </div>

    <div className={styles.formContainer}>
      <FormLogin />
    </div>
  </main>
);

export default RightPanel;
