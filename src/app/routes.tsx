import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { StoresListPage } from './pages/StoresListPage';
import { CityHubPage } from './pages/CityHubPage';
import { StoreDetailPage } from './pages/StoreDetailPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <StoresListPage /> },
      { path: ':cidade', element: <CityHubPage /> },
      { path: ':cidade/:loja', element: <StoreDetailPage /> }
    ]
  }
]);
