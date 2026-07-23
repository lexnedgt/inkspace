import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from '@presentation/contexts/ThemeContext';
import { UIProvider } from '@presentation/contexts/UIContext';
import { router } from './routes/AppRouter';

export default function App() {
  return (
    <ThemeProvider>
      <UIProvider>
        <RouterProvider router={router} />
      </UIProvider>
    </ThemeProvider>
  );
}
