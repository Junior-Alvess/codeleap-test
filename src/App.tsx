import AppRouter from './routes';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
    return (
        <ErrorBoundary>
            <AppRouter />
            <Toaster position="top-right" />
        </ErrorBoundary>
    );
}

export default App;
