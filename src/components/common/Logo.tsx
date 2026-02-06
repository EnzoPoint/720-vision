import styles from '@/styles/components/common/Logo.module.scss';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
}

export default function Logo({ size = 'medium' }: LogoProps) {
  return (
    <div className={`${styles.logo} ${styles[size]}`}>
      <div className={styles.circles}>
        <div className={styles.circle} style={{ background: '#F67A7D' }} />
        <div className={styles.circle} style={{ background: '#FBD987' }} />
        <div className={styles.circle} style={{ background: '#C7FEE0' }} />
      </div>
      <div className={styles.text}>720 VISION</div>
    </div>
  );
}