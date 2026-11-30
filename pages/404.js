import Head from 'next/head';

// Page 404 : oriente le visiteur au lieu d'afficher une erreur vide.
export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page introuvable — Pyramide Record</title>
        <meta name="robots" content="noindex" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="/css/tokens.css?v=3" />
        <link rel="stylesheet" href="/css/components.css?v=9" />
      </Head>
      <main
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '32px 20px',
          background: 'var(--obsidian, #0B1017)',
          color: 'var(--bone, #EDE7DA)',
          fontFamily: 'var(--font-body, system-ui, sans-serif)',
        }}
      >
        <p style={{ letterSpacing: '.18em', textTransform: 'uppercase', fontSize: 13, color: 'var(--gold, #E0A33A)', margin: 0 }}>
          Erreur 404
        </p>
        <h1 style={{ fontFamily: 'var(--font-display, Georgia, serif)', fontWeight: 400, fontSize: 'clamp(32px, 7vw, 56px)', margin: '12px 0 8px' }}>
          Cette page est introuvable.
        </h1>
        <p style={{ maxWidth: 460, lineHeight: 1.6, opacity: 0.8, margin: '0 0 4px' }}>
          Le lien est peut-être ancien ou mal écrit. Voici où aller :
        </p>
        <p style={{ maxWidth: 460, lineHeight: 1.6, opacity: 0.55, fontSize: 14, margin: '0 0 28px' }}>
          This page could not be found. Here is where to go:
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <a className="btn btn--lg" href="/pages/booking.html">Réserver une session</a>
          <a className="btn btn--ghost btn--lg" href="/pages/services.html">Nos services</a>
          <a className="btn btn--ghost btn--lg" href="/index.html">Accueil</a>
        </div>
      </main>
    </>
  );
}
