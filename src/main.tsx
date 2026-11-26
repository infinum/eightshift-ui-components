import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '../font-faces/dm-mono.css';
import '../lib/index.css';
import '../lib/themes.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<App />
	</React.StrictMode>,
);
