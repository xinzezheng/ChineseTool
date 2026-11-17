import React, { Component, ErrorInfo, ReactNode } from 'react';
import { safeStorage } from '../utils/safeStorage';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  constructor(props: Props) {
    super(props);
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an unhandled render error:', error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    // 清理可能导致状态错乱的本地缓存
    try {
      safeStorage.removeItem('app_active_subject');
      safeStorage.removeItem('gsp_current_sketch');
    } catch {
      // 忽略
    }
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F5EE] text-[#1F1C18] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-2xl border-2 border-[#E5DACB] shadow-xl p-6 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>

            <div>
              <h2 className="text-xl font-bold font-serif text-[#1F1C18]">
                {this.props.fallbackTitle || '页面加载遇到轻微异常'}
              </h2>
              <p className="text-xs text-[#7A6E5E] mt-2 leading-relaxed">
                可能是浏览器缓存或渲染状态未同步，点击下方按钮即可一键重置并快速恢复。
              </p>
            </div>

            {this.state.error && (
              <div className="text-left bg-[#F9F6F0] p-3 rounded-lg border border-[#E5DACB] text-[11px] font-mono text-red-700 overflow-x-auto max-h-28">
                {this.state.error.toString()}
              </div>
            )}

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="w-full py-2.5 px-4 rounded-xl bg-[#8C2E22] hover:bg-[#722319] text-white font-bold text-sm shadow-sm transition-all cursor-pointer"
              >
                一键恢复并重新加载
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
