import React from 'react';
import ReactDOM from 'react-dom/client';
import ShopContextProvider from './Context/ShopContext.jsx';
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
 <ShopContextProvider>
  <App />
 </ShopContextProvider>,
)
