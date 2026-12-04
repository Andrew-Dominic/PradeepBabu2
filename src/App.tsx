import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PAGE_TEMPLATES, MODAL_CONTACT_HTML, MODAL_COLOPHON_HTML } from './data/pageTemplates';
import { hydrateStudioPage } from './utils/hydrateStudioPage';
import { resolveRouteKey, type RouteKey } from './utils/studioLogic';

const titles: Record<RouteKey, string> = {
  home: 'Shihan M. Pradeep Babu | Karate & PRAJAYA Foundation',
  about: 'Life & Achievements | Shihan M. Pradeep Babu',
  services: 'Karate Training | Shihan M. Pradeep Babu',
  mentorship: 'Karate Programs | Shihan M. Pradeep Babu',
  terms: 'Terms | Shihan M. Pradeep Babu',
  privacy: 'Privacy | Shihan M. Pradeep Babu',
};

export default function App() {
  const route = resolveRouteKey(window.location.pathname);
  const pageRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [modal, setModal] = useState<'contact' | 'colophon' | null>(null);

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    document.title = titles[route];
    const navigate = (href: string) => { window.location.assign(href); };
    const cleanup = hydrateStudioPage(page, route, {
      onNavigate: navigate,
      onOpenContact: () => setModal('contact'),
      onOpenColophon: () => setModal('colophon'),
      onOpenVideoHome: () => navigate('/about/'),
      onOpenVideoServices: () => navigate('/mentorship/'),
    });
    return cleanup;
  }, [route]);

  useEffect(() => {
    if (!modal) return;
    const el = modalRef.current;
    if (!el) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (target.closest('.styles_closeContact__6mE1h, .styles_contactModule_backdrop__20x0o, .styles_coloPhonModule_backdrop__EL3wJ')) setModal(null);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setModal(null); };
    el.addEventListener('click', onClick);
    window.addEventListener('keydown', onKey);
    return () => { el.removeEventListener('click', onClick); window.removeEventListener('keydown', onKey); };
  }, [modal]);

  return <>
    <div ref={pageRef} dangerouslySetInnerHTML={{ __html: PAGE_TEMPLATES[route] }} />
    {modal && <div ref={modalRef} dangerouslySetInnerHTML={{ __html: modal === 'contact' ? MODAL_CONTACT_HTML : MODAL_COLOPHON_HTML }} />}
  </>;
}
