import { StrictMode, Component } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/main.css';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#071024] text-[#faf5eb] p-6 text-center">
          <div className="glass-card rounded-3xl p-8 max-w-md space-y-3">
            <h1 className="font-serif-title text-3xl text-[#f6c96e]">Ups, ocurrió un detallito</h1>
            <p className="text-sm text-[#faf5eb]/80">Recarga la página para volver a abrir tu regalo.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
