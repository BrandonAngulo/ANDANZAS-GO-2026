import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { I18nProvider } from './i18n';
<<<<<<< HEAD
import { AuthProvider } from './contexts/AuthContext';
=======
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <I18nProvider>
<<<<<<< HEAD
      <AuthProvider>
        <App />
      </AuthProvider>
=======
      <App />
>>>>>>> c12af4d34c43177ea73be8127165173b4d95e3a3
    </I18nProvider>
  </React.StrictMode>
);