import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { StoresListPage } from './pages/StoresListPage';
import { StoreDetailPage } from './pages/StoreDetailPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'lojas/sao-paulo',
        element: <StoresListPage />
      },
      {
        path: 'lojas/sao-paulo/:cidade',
        element: <StoreDetailPage />
      }
    ]
  }
]);
