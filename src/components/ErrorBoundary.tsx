import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen w-full items-center justify-center bg-slate-950 p-6 text-[#FFFBEB]">
          <div className="w-full max-w-sm rounded-2xl border border-[#F59E0B]/40 bg-[#1E1B4B] p-6 text-center shadow-2xl">
            <h2 className="font-display-te text-lg font-bold text-[#FDE68A]">
              ఏదో చిన్న సమస్య వచ్చింది
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#FFFBEB]/80">
              యాప్‌ను రీలోడ్ చేసి మళ్లీ ప్రయత్నించండి.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#F59E0B] px-5 py-2 text-xs font-bold text-[#1E1B4B] hover:bg-[#F59E0B]/90"
            >
              మళ్లీ లోడ్ చేయండి
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
