import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('Application ErrorBoundary:', error);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      let display = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed && parsed.error && parsed.operationType) {
          display = `Firestore ${parsed.operationType} error on ${parsed.path || 'database'}: ${parsed.error}`;
        }
      } catch {
        // plain error message
      }

      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            background: '#f2f4f6',
            padding: 24,
          }}
        >
          <div
            style={{
              maxWidth: 520,
              width: '100%',
              background: '#fff',
              border: '1px solid #dfe4ea',
              borderTop: '4px solid #c92a2a',
              borderRadius: 4,
              padding: 24,
            }}
          >
            <h2 style={{ margin: '0 0 10px', color: '#124f6d' }}>Something went wrong</h2>
            <p style={{ margin: '0 0 18px', color: '#445', lineHeight: 1.5, wordBreak: 'break-word' }}>
              {display}
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => window.location.reload()}
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
