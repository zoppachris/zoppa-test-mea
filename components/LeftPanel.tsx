import React from 'react';
import Image from 'next/image';
import styles from '@/styles/Left.module.css';

const LeftPanel: React.FC = () => (
  <aside className={styles.left}>
    <div className={styles.bgWrap}>
      <Image
        src="https://www.shutterstock.com/shutterstock/photos/2474260777/display_1500/stock-photo-high-rise-buildings-in-office-area-2474260777.jpg"
        alt="Building"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className={styles.bgImage}
      />
      <div className={styles.overlay} />
    </div>

    <div className={styles.content}>
      <h2 className={styles.title}>KOMUNITAS MEA</h2>
      <p className={styles.subtitle}>Komunitas Jago Jualan Online</p>
    </div>
  </aside>
);

export default LeftPanel;
