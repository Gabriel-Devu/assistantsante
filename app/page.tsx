export default function Home() {
  return (
    <>
      <header className="header">
        <img src="/images/logo-assistantsante.png" alt="Assistant Santé" height="50" />
        <nav>
          <a href="#inscription">Inscription</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section
        className="hero"
        style={{ backgroundImage: "url('/images/hero-dentaire.jpg')" }}
      >
        <div className="hero-content">
          <h1>Réceptionniste IA dentaire 24/7</h1>
          <p>Moins d’appels manqués. Plus de rendez-vous.</p>
          <button className="cta">Essai gratuit 30 jours</button>
        </div>
      </section>

      <footer className="site-footer">
        <div className="stats">
          <div><strong>+27%</strong><p>Augmentation des rendez-vous</p></div>
          <div><strong>-42%</strong><p>Réduction des appels manqués</p></div>
          <div><strong>-31%</strong><p>Réduction des coûts administratifs</p></div>
        </div>

        <p className="loi25">
          🔐 Les informations collectées sont utilisées uniquement pour la gestion
          des services. Aucune donnée patient n’est stockée sans consentement.
        </p>
      </footer>
    </>
  );
}

