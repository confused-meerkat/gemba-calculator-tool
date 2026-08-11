import styles from './WorkflowComparison.module.css';

const TODAY_ROWS = [
  { customer: 'Customer A', channel: 'Portal' },
  { customer: 'Customer B', channel: 'Excel' },
  { customer: 'Customer C', channel: 'WhatsApp' },
  { customer: 'Customer D', channel: 'Email' },
  { customer: 'Customer E', channel: 'Calls' },
];

const SHARED_ROWS = ['Customer A', 'Customer B', 'Customer C', 'Customer D', 'Customer E'];

export function WorkflowComparison() {
  return (
    <section className={styles.wrap}>
      <h2 className={styles.heading}>
        What if every customer did not require a different operating process?
      </h2>

      {/* TODAY */}
      <div className={styles.diagram}>
        <p className={styles.stateLabel}>Today</p>

        <div className={styles.todayGrid}>
          <div className={styles.customersCol}>
            {TODAY_ROWS.map((row) => (
              <div key={row.customer} className={styles.customerRow}>
                <span className={styles.customerPill}>{row.customer}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
                <span className={styles.channelPill}>{row.channel}</span>
              </div>
            ))}
          </div>

          <div className={styles.opsFunnel}>
            <div className={styles.funnelLine} aria-hidden="true" />
            <div className={styles.opsBox}>
              <span className={styles.opsLabel}>Operations team</span>
            </div>
            <div className={styles.friction} aria-hidden="true">
              <span className={styles.frictionArrow}>↕</span>
              <p className={styles.frictionText}>
                Constantly translating
                <br />
                between systems
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className={styles.transition} aria-hidden="true">
        <span className={styles.transitionLine} />
        <span className={styles.transitionLabel}>vs</span>
        <span className={styles.transitionLine} />
      </div>

      {/* SHARED */}
      <div className={styles.diagram}>
        <p className={styles.stateLabel} data-emphasis="true">
          Shared operational visibility
        </p>

        <div className={styles.sharedGrid}>
          <div className={styles.sharedCustomers}>
            {SHARED_ROWS.map((customer) => (
              <div key={customer} className={styles.sharedCustomerRow}>
                <span className={styles.customerPill}>{customer}</span>
                <span
                  className={styles.sharedConnector}
                  aria-hidden="true"
                />
              </div>
            ))}
            <div className={styles.sharedTrunk} aria-hidden="true" />
          </div>

          <div className={styles.sharedFlow}>
            <div className={styles.sharedViewBox}>
              <span className={styles.opsLabel}>Shared operational view</span>
            </div>
            <div className={styles.sharedDownArrow} aria-hidden="true">
              ↓
            </div>
            <div className={styles.opsBox}>
              <span className={styles.opsLabel}>Operations team</span>
            </div>
          </div>
        </div>

        <p className={styles.sharedCaption}>
          One operating view. Less dependency on follow-ups to know what is
          happening.
        </p>
      </div>
    </section>
  );
}
