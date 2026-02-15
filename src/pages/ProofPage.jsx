import { useState } from 'react';
import { useSubmissionStore } from '../store/submissionStore';

export const ProofPage = () => {
  const {
    submission,
    stepsCompleted,
    updateSubmission,
    toggleStep,
    validateURL,
    isShipped,
    allStepsCompleted,
    allLinksProvided
  } = useSubmissionStore();
  const [copied, setCopied] = useState(false);

  const steps = [
    '01 - Problem',
    '02 - Market',
    '03 - Architecture',
    '04 - HLD',
    '05 - LLD',
    '06 - Build',
    '07 - Test',
    '08 - Ship'
  ];

  const handleCopySubmission = async () => {
    const text = `------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${submission.lovableLink}
GitHub Repository: ${submission.githubLink}
Live Deployment: ${submission.deployedLink}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.createElement('textarea');
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // fail silently but log — prevents unhandled promise rejections
      // and avoids crashing in unusual environments
      // eslint-disable-next-line no-console
      console.error('copy failed', err);
    }
  };

  const shipped = isShipped();

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Project 3 — Proof</h1>
        <div style={{...styles.statusBadge, ...(shipped ? styles.statusShipped : styles.statusInProgress)}}>
          {shipped ? 'Shipped' : 'In Progress'}
        </div>
      </div>

      {shipped && (
        <div style={styles.successMessage}>
          ✓ Project 3 Shipped Successfully.
        </div>
      )}

      {/* Step Completion Overview */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Step Completion Overview</h2>
        <div style={styles.stepsGrid}>
          {steps.map((step, i) => (
            <div key={i} style={styles.stepCard}>
              <input
                type="checkbox"
                checked={!!stepsCompleted[i]}
                onChange={() => toggleStep(i)}
                style={styles.checkbox}
              />
              <span style={styles.stepLabel}>{step}</span>
              {!!stepsCompleted[i] && <span style={styles.checkmark}>✓</span>}
            </div>
          ))}
        </div>
        <div style={styles.stepsSummary}>
          {allStepsCompleted() ? (
            <span style={styles.summaryComplete}>All steps completed ✓</span>
          ) : (
            <span style={styles.summaryIncomplete}>
              {stepsCompleted.filter(s => s).length}/8 steps completed
            </span>
          )}
        </div>
      </section>

      {/* Artifact Collection */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Artifact Collection</h2>
        <p style={styles.sectionDesc}>Required to mark Shipped</p>
        
        <div style={styles.inputGroup}>
          <label style={styles.label} htmlFor="lovableLink">
            Lovable Project Link *
            {submission.lovableLink && (
              <span style={validateURL(submission.lovableLink) ? styles.valid : styles.invalid}>
                {validateURL(submission.lovableLink) ? ' ✓ Valid' : ' ✗ Invalid URL'}
              </span>
            )}
          </label>
          <input
            id="lovableLink"
            type="url"
            style={styles.input}
            value={submission.lovableLink || ''}
            onChange={(e) => updateSubmission('lovableLink', e.target.value)}
            placeholder="https://lovable.dev/projects/..."
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label} htmlFor="githubLink">
            GitHub Repository Link *
            {submission.githubLink && (
              <span style={validateURL(submission.githubLink) ? styles.valid : styles.invalid}>
                {validateURL(submission.githubLink) ? ' ✓ Valid' : ' ✗ Invalid URL'}
              </span>
            )}
          </label>
          <input
            id="githubLink"
            type="url"
            style={styles.input}
            value={submission.githubLink || ''}
            onChange={(e) => updateSubmission('githubLink', e.target.value)}
            placeholder="https://github.com/username/repo"
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label} htmlFor="deployedLink">
            Deployed URL *
            {submission.deployedLink && (
              <span style={validateURL(submission.deployedLink) ? styles.valid : styles.invalid}>
                {validateURL(submission.deployedLink) ? ' ✓ Valid' : ' ✗ Invalid URL'}
              </span>
            )}
          </label>
          <input
            id="deployedLink"
            type="url"
            style={styles.input}
            value={submission.deployedLink || ''}
            onChange={(e) => updateSubmission('deployedLink', e.target.value)}
            placeholder="https://your-app.vercel.app"
          />
        </div>

        <div style={styles.linksSummary}>
          {allLinksProvided() ? (
            <span style={styles.summaryComplete}>All links provided ✓</span>
          ) : (
            <span style={styles.summaryIncomplete}>Please provide all 3 links</span>
          )}
        </div>
      </section>

      {/* Final Submission Export */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Final Submission</h2>
        <button
          style={{...styles.copyButton, ...(copied && styles.copyButtonSuccess)}}
          onClick={handleCopySubmission}
          disabled={!allLinksProvided()}
        >
          {copied ? '✓ Copied!' : '📋 Copy Final Submission'}
        </button>
        {!allLinksProvided() && (
          <p style={styles.hint}>Complete all links above to enable copy</p>
        )}
      </section>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px',
    backgroundColor: '#fff',
    minHeight: '100vh'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    paddingBottom: '24px',
    borderBottom: '2px solid #e5e5e5'
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#000',
    margin: 0
  },
  statusBadge: {
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600'
  },
  statusInProgress: {
    backgroundColor: '#fef3c7',
    color: '#92400e'
  },
  statusShipped: {
    backgroundColor: '#d1fae5',
    color: '#065f46'
  },
  successMessage: {
    backgroundColor: '#d1fae5',
    border: '1px solid #10b981',
    borderRadius: '8px',
    padding: '16px 20px',
    marginBottom: '32px',
    fontSize: '16px',
    fontWeight: '500',
    color: '#065f46',
    textAlign: 'center'
  },
  section: {
    marginBottom: '40px'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#000',
    margin: '0 0 8px 0'
  },
  sectionDesc: {
    fontSize: '14px',
    color: '#666',
    margin: '0 0 20px 0'
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px',
    marginBottom: '16px'
  },
  stepCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    backgroundColor: '#fafafa',
    border: '1px solid #e5e5e5',
    borderRadius: '8px'
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer'
  },
  stepLabel: {
    fontSize: '14px',
    color: '#333',
    flex: 1
  },
  checkmark: {
    color: '#10b981',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  stepsSummary: {
    padding: '12px',
    backgroundColor: '#fafafa',
    borderRadius: '6px',
    textAlign: 'center'
  },
  summaryComplete: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#10b981'
  },
  summaryIncomplete: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#666'
  },
  inputGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
    marginBottom: '8px'
  },
  valid: {
    color: '#10b981',
    fontSize: '13px',
    fontWeight: '600'
  },
  invalid: {
    color: '#ef4444',
    fontSize: '13px',
    fontWeight: '600'
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    boxSizing: 'border-box'
  },
  linksSummary: {
    padding: '12px',
    backgroundColor: '#fafafa',
    borderRadius: '6px',
    textAlign: 'center',
    marginTop: '16px'
  },
  copyButton: {
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '14px 28px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  copyButtonSuccess: {
    backgroundColor: '#10b981'
  },
  hint: {
    fontSize: '13px',
    color: '#999',
    marginTop: '8px',
    fontStyle: 'italic'
  }
};
