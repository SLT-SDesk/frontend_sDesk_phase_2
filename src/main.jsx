import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './redux/configStore.js';
// Bundled Bootstrap and Font Awesome CSS locally to remove external CDN dependencies (jsdelivr, cdnjs)
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import App from './App.jsx';

// TESTING PURPOSES ONLY- CD.Yml

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
</Provider>
);
