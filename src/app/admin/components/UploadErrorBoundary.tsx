/**
 * Error Boundary for Asset Upload Form — T021
 *
 * Catches upload-related errors and displays user-friendly recovery UI
 * Prevents full page crashes from upload failures
 */

import React, { Component, ReactNode } from 'react';
import { classifyError, type ClassifiedError } from '../lib/error-utils';
import styles from './UploadErrorBoundary.module.css';

interface Props {
  children: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  classifiedError: ClassifiedError | null;
}

export class UploadErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      classifiedError: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    const classifiedError = classifyError(error);
    return {
      hasError: true,
      error,
      classifiedError,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
    console.error('Upload error caught by boundary:', error, errorInfo);
  }

  reset = (): void => {
    this.setState({
      hasError: false,
      error: null,
      classifiedError: null,
    });
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { classifiedError } = this.state;

    return (
      <div className={styles.errorBoundary} role="alert" aria-live="polite">
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>⚠️</div>

          <h2 className={styles.errorTitle}>Upload Error</h2>

          <p className={styles.errorMessage}>
            {classifiedError?.userMessage || 'Something went wrong.'}
          </p>

          {classifiedError?.actionable && (
            <div className={styles.actionableError}>
              <strong>What to do:</strong> {classifiedError.actionable}
            </div>
          )}

          <div className={styles.buttonGroup}>
            <button
              onClick={this.reset}
              className={styles.primaryButton}
              aria-label="Try uploading again"
            >
              Try Again
            </button>

            <button
              onClick={() => window.location.reload()}
              className={styles.secondaryButton}
              aria-label="Reload page"
            >
              Reload Page
            </button>
          </div>

          {process.env.NODE_ENV === 'development' && (
            <details className={styles.debugInfo}>
              <summary>Developer Info</summary>
              <pre>{this.state.error?.message}</pre>
            </details>
          )}
        </div>
      </div>
    );
  }
}
