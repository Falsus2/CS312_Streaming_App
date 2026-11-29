import React from 'react';
import { BrowserRouter } from "react-router-dom";  // which components should be displayed - updating browser's URL
import { createRoot } from 'react-dom/client';
import MediaDetails from './components/MediaDetails';
import App from './components/App';

const root = createRoot(document.getElementById('root'));
root.render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);