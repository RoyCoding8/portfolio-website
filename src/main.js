import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';

import { initTheme } from './components/theme.js';
import { initNavigation } from './components/navigation.js';
import { initTabGroup } from './components/coursework.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initTabGroup('[role="tablist"]');
});
