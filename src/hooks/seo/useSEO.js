import { useContext, useEffect } from 'react';
import { HeadContext } from '../../context/seo/HeadContext';
import { headTags } from '../../utils/seo/HeadTagUtility';

function setTag(tagName, key, value, attribute, content) {
  let element = document.head.querySelector(`${tagName}[${key}="${value}"]`);
  if (!element) {
    element = document.createElement(tagName);
    element.setAttribute(key, value);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, content);
}

/**
 * Writes a route's title, meta tags, canonical and structured data into the head.
 * Pass module-level constants: a new object on every render rewrites the head every render.
 */
export function useSEO(metadata, jsonLd) {
  const buildHead = useContext(HeadContext);
  if (buildHead) Object.assign(buildHead, { metadata, jsonLd });

  useEffect(() => {
    const head = headTags(metadata, jsonLd);
    document.title = head.title;
    head.meta.forEach(([key, value, content]) => setTag('meta', key, value, 'content', content));
    if (head.canonical) setTag('link', 'rel', 'canonical', 'href', head.canonical);
    else document.head.querySelector('link[rel="canonical"]')?.remove();
    document.head.querySelectorAll('script[data-seo]').forEach((node) => node.remove());
    head.jsonLd.forEach((block) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo', '');
      script.textContent = JSON.stringify(block);
      document.head.appendChild(script);
    });
  }, [metadata, jsonLd]);
}
