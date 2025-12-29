import { Component, ErrorInfo } from 'react';
import Button from '../Button';
import { ErrorBoundaryProps, ErrorBoundaryState } from './types';

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        console.error('Error caught by boundary:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-background p-4">
                    <div className="text-center max-w-md">
                        <h1 className="text-3xl font-bold mb-4 text-primary-foreground">
                            Oops! Something went wrong
                        </h1>
                        <p className="text-muted-foreground mb-6">
                            We're sorry for the inconvenience. Please try reloading the page.
                        </p>
                        <Button
                            text="Reload Page"
                            onClick={() => window.location.reload()}
                        />
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
