import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
          <h1 className="text-4xl font-bold text-red-600 mb-4">
            App crashed. Please refresh.
          </h1>
          <button
            onClick={() => window.location.reload()}
            className="px-3 py-1 bg-black text-xs text-white rounded-full hover:bg-gray-700"
          >
            Refresh
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
