import LeftPanel from '@/components/LeftPanel';
import RightPanel from '@/components/RightPanel';
import styles from '@/styles/page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <LeftPanel />
      <RightPanel />
    </div>
  );
}
