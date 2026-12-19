import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#FDF9FC] p-6">
          <div className="max-w-md rounded-2xl border border-[#EADAE5] bg-white p-8 text-center shadow-sm">
            <h1 className="font-display text-2xl font-bold text-[#2A0E38]">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-[#4C3A57]">
              Please refresh the page to continue browsing the portfolio.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-[#3B174D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#52216B]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
