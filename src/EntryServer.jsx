// Renders one route to HTML for scripts/PageBuildService.mjs, along with the head tags the route asked for.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { company, indexable } from './constants/companies/CompanyConstants';
import { pagePaths } from './constants/routes/RouteConstants';
import { HeadContext } from './context/seo/HeadContext';
import { headTags } from './utils/seo/HeadTagUtility';

export { company, indexable, pagePaths };

export function renderPage(path) {
  const head = {};
  const html = renderToString(
    <StrictMode>
      <HeadContext value={head}>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </HeadContext>
    </StrictMode>
  );
  return { html, ...headTags(head.metadata, head.jsonLd) };
}
