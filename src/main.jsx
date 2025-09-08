import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import OrderProvider from './context/OrderContext.jsx';
import { Toaster } from 'react-hot-toast';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { UserProvider } from './context/UserContext.jsx';
import { LoaderProvider } from './context/LoaderContext.jsx';
import { PrefetchProvider } from "./context/PrefetchContext.jsx";
import { WishlistProvider } from './context/WishlistContext.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <LoaderProvider>
      <PrefetchProvider>
        <UserProvider>
          <LanguageProvider>
            <OrderProvider>
              <WishlistProvider>
                <StrictMode>
                  <App />
                  <Toaster position="bottom-center" />
                </StrictMode>
              </WishlistProvider>
            </OrderProvider>
          </LanguageProvider>
        </UserProvider>
      </PrefetchProvider>
    </LoaderProvider>
  </BrowserRouter>
)
