import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ServiceFallbackPage } from './ServiceFallbackPage';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
  mode: 'render' | 'network';
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = {
    hasError: false,
    mode: 'render',
  };

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    const msg = error?.message ?? '';
    const isNetwork =
      /chunk|loading css|failed to fetch|dynamically imported module|network/i.test(
        msg
      );
    return {
      hasError: true,
      mode: isNetwork ? 'network' : 'render',
    };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Prevent crashing unhandled display errors; render calm contact fallback instead
  }

  render() {
    if (this.state.hasError) {
      return (
        <ServiceFallbackPage
          mode={this.state.mode}
          onRetry={() => window.location.reload()}
        />
      );
    }

    return this.props.children;
  }
}
