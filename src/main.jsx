import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { StyleSheetManager } from 'styled-components';
import { store } from './redux/configStore.js';
import { getCspNonce } from './utils/cspNonce.js';
import App from './App.jsx';

// TESTING PURPOSES ONLY- CD.Yml

const cspNonce = getCspNonce();
const emotionCache = createCache({
  key: 'css',
  ...(cspNonce ? { nonce: cspNonce } : {}),
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <CacheProvider value={emotionCache}>
    <StyleSheetManager {...(cspNonce ? { nonce: cspNonce } : {})}>
      <Provider store={store}>
        <App />
      </Provider>
    </StyleSheetManager>
  </CacheProvider>
);
