import { FiCheck, FiMinus } from 'react-icons/fi';
import styles from './ComparisonTable.module.css';

export default function ComparisonTable({ rows }) {
  const renderCell = (value) => {
    if (value === true) return <FiCheck className={styles.check} aria-label="Included" />;
    if (value === false) return <FiMinus className={styles.dash} aria-label="Not included" />;
    return <span className={styles.cellText}>{value}</span>;
  };

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Feature</th>
            <th scope="col">Starter</th>
            <th scope="col">Professional</th>
            <th scope="col">Enterprise</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature}>
              <th scope="row">{row.feature}</th>
              <td>{renderCell(row.starter)}</td>
              <td>{renderCell(row.professional)}</td>
              <td>{renderCell(row.enterprise)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
