import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { startOffline } from './install';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<React.StrictMode><App /></React.StrictMode>);
startOffline();
