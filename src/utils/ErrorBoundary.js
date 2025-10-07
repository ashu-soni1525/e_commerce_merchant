import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("Error Boundary caught:", error, info);
  }

  handleReload = () => {
    
    window.location.replace('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex flex-col items-center justify-center h-screen text-center px-6 bg-customGray"
          style={{
            backgroundImage: "url(/images/sww.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="bg-white/90 rounded-2xl shadow-lg p-10 max-w-md backdrop-blur-sm">
            <h1 className="text-2xl font-bold text-[#dc2626] flex items-center justify-center gap-2">
              ⚠️ Something went wrong!
            </h1>

            <p className="text-gray-700 mt-3">
              {this.state.error?.message || "An unexpected error occurred."}
            </p>

            <button
              onClick={this.handleReload}
              className="mt-6 bg-gradient-to-r from-gradientFrom to-gradientTo text-white px-6 py-2 rounded-xl shadow-md hover:opacity-90 transition-all duration-200"
            >
              🔄 Home Page
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-6">
            If the issue persists, please contact support.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
