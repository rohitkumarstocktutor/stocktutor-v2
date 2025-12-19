import styles from "./page.module.css";
import "@fontsource/alfa-slab-one";
import "@fontsource/poppins";

function MobileCurriculum() {
  return (
    <div className="block sm:block lg:hidden">
      <div className={styles.main}>
        <h1 className={styles.heading}>CURRICULUM</h1>
        <div className={styles.section}>
          <div className={styles.number}>1</div>
          <div className={styles.textbox1}>
            <h3>
              BASICS OF <br /> STOCK MARKET
            </h3>
            <ul>
              <li>Portfolio Management</li>
              <li>Company Analysis</li>
              <li>Market Psychology</li>
            </ul>
          </div>
        </div>
        <div className={`${styles.section} ${styles.alternate}`}>
          <div className={styles.textbox3}>
            <h3>
              TECHNICAL <br /> ANALYSIS
            </h3>
            <ul>
              <li>Chart Patterns</li>
              <li>Trading Strategies</li>
              <li>Backtesting</li>
            </ul>
          </div>
          <div className={styles.number}>2</div>
        </div>
        <div className={styles.section}>
          <div className={styles.number}>3</div>
          <div className={styles.textbox2}>
            <h3>
              FUNDAMENTAL
              <br /> ANALYSIS
            </h3>
            <ul>
              <li>Financial Statements</li>
              <li>Company Reports</li>
              <li>Market Research</li>
            </ul>
          </div>
        </div>
        <div className={`${styles.section} ${styles.alternate}`}>
          <div className={styles.textbox4}>
            <h3>DERIVATIVES AND STRATEGIES</h3>
            <ul>
              <li>Live Trading</li>
              <li>Options Strategies</li>
              <li>Hedging Strategies</li>
            </ul>
          </div>
          <div className={styles.number}>4</div>
        </div>
      </div>
    </div>
  );
}

export default MobileCurriculum;
