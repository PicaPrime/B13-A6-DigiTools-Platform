import { Component } from 'react';

// Suspense only handles "still loading". If the fetch fails, the component throws,
// and an error boundary is what catches that and shows a fallback instead.
// Error boundaries must be class components (React has no hook for this yet).
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export default ErrorBoundary;
