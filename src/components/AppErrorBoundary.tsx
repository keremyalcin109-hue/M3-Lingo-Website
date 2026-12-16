import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Beklenmeyen bir hata oluştu.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('M3-Lingo ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6FBF8] text-[#141E19] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#BECAC2] rounded-[28px] p-7 space-y-4 text-center">
            <h1 className="font-display text-2xl font-bold">Bir sorun oluştu</h1>
            <p className="text-sm text-[#404B44] leading-relaxed break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full py-3.5 px-5 rounded-full bg-[#00875A] hover:bg-[#006B47] text-white font-display font-bold text-sm cursor-pointer"
            >
              Sayfayı Yenile
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
