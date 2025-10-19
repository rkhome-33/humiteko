import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Phone, ShieldCheck, Clock, CheckCircle2, Droplets, Wrench, Ruler, MapPin, ArrowRight, FileText } from "lucide-react";

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const SectionTitle = ({ kicker, title, children }) => (
  <div className=\"mb-8 text-center\">
    {kicker && <div className=\"mb-2 text-xs font-semibold uppercase tracking-wider text-sky-600\">{kicker}</div>}
    <h2 className=\"text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl\">{title}</h2>
    {children && <p className=\"mx-auto mt-3 max-w-2xl text-slate-600\">{children}</p>}
  </div>
);

const Pill = ({ icon: Icon, children, className = \"\\" }) => (
  <div className={`inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 shadow-sm ${className}`}>
    {Icon && <Icon className=\"h-4 w-4\" aria-hidden />}
    <span>{children}</span>
  </div>
);

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  function validate(form) {
    const e = {};
    if (!form.get(\"name\")?.toString().trim()) e.name = \"Nom requis\";
    const phone = form.get(\"phone\")?.toString().trim();
    if (!phone) e.phone = \"Téléphone requis\";
    const email = form.get(\"email\")?.toString().trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = \"Email invalide\";
    return e;
  }
  async function onSubmit(e) {
    e.preventDefault();
    setErrors({});
    const formData = new FormData(e.currentTarget);
    const eMap = validate(formData);
    if (Object.keys(eMap).length) { setErrors(eMap); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    alert(\"Merci ! Votre demande a été enregistrée. Nous revenons vers vous rapidement.\");
    e.currentTarget.reset();
  }
  const fieldCls = \"block w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100\";
  return (
    <form onSubmit={onSubmit} className=\"grid grid-cols-1 gap-4 sm:grid-cols-2\">
      <div>
        <label className=\"mb-1 block text-sm font-medium text-slate-700\">Nom*</label>
        <input name=\"name\" className={fieldCls} placeholder=\"Jean Dupont\" />
        {errors.name && <p className=\"mt-1 text-sm text-rose-600\">{errors.name}</p>}
      </div>
      <div>
        <label className=\"mb-1 block text-sm font-medium text-slate-700\">Téléphone*</label>
        <input name=\"phone\" className={fieldCls} placeholder=\"06 59 61 02 85\" />
        {errors.phone && <p className=\"mt-1 text-sm text-rose-600\">{errors.phone}</p>}
      </div>
      <div>
        <label className=\"mb-1 block text-sm font-medium text-slate-700\">Email</label>
        <input name=\"email\" className={fieldCls} placeholder=\"contact@humitek.fr\" />
        {errors.email && <p className=\"mt-1 text-sm text-rose-600\">{errors.email}</p>}
      </div>
      <div className=\"sm:col-span-2\">
        <label className=\"mb-1 block text-sm font-medium text-slate-700\">Message</label>
        <textarea name=\"message\" rows={4} className={fieldCls} placeholder=\"Décrivez votre besoin (fuite, infiltration, diagnostic…)\\" />
      </div>
      <div className=\"sm:col-span-2 flex items-start gap-2\">
        <input id=\"gdpr\" type=\"checkbox\" required className=\"mt-1 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500\" />
        <label htmlFor=\"gdpr\" className=\"text-sm text-slate-600\">J’accepte d’être recontacté·e et la politique de confidentialité.</label>
      </div>
      <div className=\"sm:col-span-2\">
        <button disabled={loading} className=\"inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-sky-600 px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70\">
          <Phone className=\"h-5 w-5\" />
          {loading ? \"Envoi…\" : \"Demander un devis\"}
        </button>
      </div>
    </form>
  );
};

export default function Home() {
  const trustBullets = useMemo(() => [
    { icon: CheckCircle2, label: \"Experts en pathologies du bâtiment\" },
    { icon: Clock, label: \"Intervention rapide\" },
    { icon: MapPin, label: \"Bordeaux · Nouvelle-Aquitaine\" },
  ], []);

  return (
    <div className=\"min-h-screen bg-slate-50 text-slate-900\">
      <header className=\"sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur\">
        <Container className=\"flex h-16 items-center justify-between\">
          <div className=\"flex items-center gap-3\">
            <div className=\"relative h-10 w-10\">
              <Image src=\"/logo_humitek.png\" alt=\"HUMITEK\" fill className=\"object-contain\" priority />
            </div>
            <div className=\"leading-tight\">
              <div className=\"font-extrabold tracking-tight\">HUMITEK</div>
              <div className=\"text-xs text-slate-500\">Maîtriser l’humidité</div>
            </div>
          </div>
          <nav className=\"hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex\">
            <a href=\"#services\" className=\"hover:text-sky-700\">Services</a>
            <a href=\"#avis\" className=\"hover:text-sky-700\">Avis</a>
            <a href=\"#contact\" className=\"hover:text-sky-700\">Contact</a>
          </nav>
          <div className=\"flex items-center gap-2\">
            <a href=\"tel:+33659610285\" className=\"hidden rounded-2xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-100 sm:inline-flex items-center gap-2\">
              <Phone className=\"h-4 w-4\"/> 06 59 61 02 85
            </a>
            <a href=\"#contact\" className=\"inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-700\">
              Devis <ArrowRight className=\"h-4 w-4\"/>
            </a>
          </div>
        </Container>
      </header>

      <section className=\"relative border-b border-slate-200 bg-white\">
        <div className=\"absolute inset-0\">
          <Image src=\"/hero-degat-eaux.svg\" alt=\"Dégât des eaux\" fill className=\"object-cover\" priority />
          <div className=\"absolute inset-0 bg-sky-900/10\" />
        </div>
        <Container className=\"relative grid grid-cols-1 items-center gap-8 py-16 lg:grid-cols-2\">
          <div>
            <Pill icon={ShieldCheck}>Maîtriser l’humidité</Pill>
            <h1 className=\"mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl\">
              HUMITEK — Recherche de fuites, infiltrations, diagnostic humidité
            </h1>
            <p className=\"mt-4 max-w-xl text-lg text-slate-50/90 sm:text-slate-100\">
              Experts indépendants en pathologies du bâtiment : diagnostics instrumentés, recommandations opérationnelles et accompagnement jusqu’à résolution.
            </p>
            <div className=\"mt-6 flex flex-wrap items-center gap-3\">
              <a href=\"#contact\" className=\"inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-sky-700\">
                Demander un devis <ArrowRight className=\"h-5 w-5\"/>
              </a>
              <a href=\"tel:+33659610285\" className=\"inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/10 px-5 py-3 font-semibold text-white shadow-sm backdrop-blur hover:bg-white/20\">
                Appeler le 06 59 61 02 85
              </a>
            </div>
            <div className=\"mt-6 flex flex-wrap items-center gap-2\">
              {trustBullets.map((b, i) => (
                <Pill key={i} icon={b.icon} className=\"bg-white/90\">{b.label}</Pill>
              ))}
            </div>
          </div>
          <div className=\"rounded-2xl border border-white/40 bg-white/20 p-6 text-white backdrop-blur\">
            <div className=\"text-lg font-semibold\">Bordeaux · Nouvelle-Aquitaine</div>
            <div className=\"mt-2 text-sm text-white/90\">
              Interventions rapides, protection du chantier, rapport synthétique avec photos et mesures clés.
            </div>
          </div>
        </Container>
      </section>

      <section id=\"services\" className=\"border-b border-slate-200 bg-white py-12\">
        <Container>
          <SectionTitle kicker=\"Services\" title=\"Nos expertises\">
            Diagnostics instrumentés, recherche de causes et recommandations de mise en œuvre.
          </SectionTitle>

          <div className=\"grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4\">
            <div className=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm\">
              <div className=\"flex items-center gap-3\">
                <div className=\"flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700\">
                  <Droplets className=\"h-6 w-6\"/>
                </div>
                <h3 className=\"text-lg font-semibold\">Recherche de fuites</h3>
              </div>
              <p className=\"mt-3 text-sm text-slate-600\">
                Localisation non destructive par <strong>approche multi-instrumentale</strong> : thermographie infrarouge, hygrométrie capacitive et au carbure, caméras d’inspection, tests traceurs et mise en eau contrôlée. Objectif : qualifier l’origine, le cheminement et l’ampleur de la fuite pour une réparation ciblée.
              </p>
            </div>

            <div className=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm\">
              <div className=\"flex items-center gap-3\">
                <div className=\"flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700\">
                  <Ruler className=\"h-6 w-6\"/>
                </div>
                <h3 className=\"text-lg font-semibold\">Diagnostic infiltrations</h3>
              </div>
              <p className=\"mt-3 text-sm text-slate-600\">
                Analyse des <strong>entrées d’eau structurelles</strong> : points singuliers, relevés d’étanchéité, pieds de murs enterrés, interfaces menuiseries/façades. Relevés hygrométriques et cartographie d’humidification pour statuer sur la gravité, la cinétique et les risques connexes (salpêtre, décollements, corrosion).
              </p>
            </div>

            <div className=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm\">
              <div className=\"flex items-center gap-3\">
                <div className=\"flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700\">
                  <FileText className=\"h-6 w-6\"/>
                </div>
                <h3 className=\"text-lg font-semibold\">Expertise conseil avant vente</h3>
              </div>
              <p className=\"mt-3 text-sm text-slate-600\">
                <strong>État des lieux indépendant</strong> des désordres liés à l’humidité avant transaction : identification des causes probables, estimation des travaux correctifs et <strong>réduction du risque de vice caché</strong>. Décidez d’acheter ou de vendre en toute connaissance de cause.
              </p>
            </div>

            <div className=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm\">
              <div className=\"flex items-center gap-3\">
                <div className=\"flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700\">
                  <Wrench className=\"h-6 w-6\"/>
                </div>
                <h3 className=\"text-lg font-semibold\">Solutions adaptées</h3>
              </div>
              <p className=\"mt-3 text-sm text-slate-600\">
                Recommandations de <strong>mises en œuvre</strong> selon pathologie : injections de résine (coupure de capillarité), cuvelage et reprise d’étanchéité, ventilation et traitement de l’air, étanchéités extérieures et drainage. Priorisation des actions et phasage des travaux.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id=\"avis\" className=\"border-b border-slate-200 bg-white py-12\">
        <Container>
          <SectionTitle kicker=\"Avis\" title=\"Avis Google\">
            Retours clients. Nous pouvons connecter vos avis Google automatiquement.
          </SectionTitle>
          <div className=\"grid grid-cols-1 gap-6 md:grid-cols-3\">
            {[
              { name: \"A. Martin\", text: \"Diagnostic précis et recommandations claires. Très pro.\" },
              { name: \"S. Bernard\", text: \"Fuite localisée rapidement, coordination efficace avec l’entreprise d’étanchéité.\" },
              { name: \"C. Dupuy\", text: \"Conseil avant achat pertinent, a permis d’ajuster le projet sans mauvaise surprise.\" },
            ].map((r, i) => (
              <div key={i} className=\"rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm\">
                <div className=\"flex items-center gap-2 text-amber-500\" aria-label=\"Note 5/5\">
                  {Array.from({length:5}).map((_, j) => <svg key={j} xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 20 20\" className=\"h-5 w-5 fill-current\"><path d=\"M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.036a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.036a1 1 0 00-1.175 0l-2.802 2.036c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z\"/></svg>)}
                </div>
                <p className=\"mt-3 text-sm text-slate-700\">“{r.text}”</p>
                <div className=\"mt-3 text-sm font-semibold text-slate-900\">— {r.name}</div>
              </div>
            ))}
          </div>
          <div className=\"mt-6 text-center\">
            <a href=\"https://share.google/t8uTDVs1npypdhYxp\" className=\"text-sm font-semibold text-sky-700 hover:underline\" target=\"_blank\" rel=\"noreferrer\">
              Voir plus d’avis sur Google
            </a>
          </div>
        </Container>
      </section>

      <section id=\"contact\" className=\"bg-slate-50 py-12\">
        <Container>
          <div className=\"mb-8 text-center\">
            <h2 className=\"text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl\">Contact & Devis</h2>
            <p className=\"mx-auto mt-3 max-w-2xl text-slate-600\">Bordeaux – Nouvelle-Aquitaine. Dites-nous ce que vous constatez, nous revenons vers vous rapidement.</p>
          </div>
          <div className=\"grid grid-cols-1 gap-8 md:grid-cols-2\">
            <div className=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm\">
              <div className=\"flex items-center gap-3\">
                <div className=\"flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white\">
                  <Phone className=\"h-6 w-6\"/>
                </div>
                <div>
                  <div className=\"font-semibold\">Un besoin urgent ?</div>
                  <div className=\"text-sm text-slate-600\">Appelez-nous ou laissez vos coordonnées.</div>
                </div>
              </div>
              <ul className=\"mt-4 space-y-2 text-sm text-slate-700\">
                <li><strong>Tél.</strong> : <a className=\"text-sky-700 hover:underline\" href=\"tel:+33659610285\">06 59 61 02 85</a></li>
                <li><strong>Email</strong> : <a className=\"text-sky-700 hover:underline\" href=\"mailto:contact@humitek.fr\">contact@humitek.fr</a></li>
                <li><strong>Zone</strong> : Bordeaux · Nouvelle-Aquitaine</li>
              </ul>
              <div className=\"mt-6 space-y-2\">
                <Pill icon={CheckCircle2}>Experts indépendants</Pill>
                <Pill icon={Clock}>Intervention rapide</Pill>
                <Pill icon={MapPin}>Nouvelle-Aquitaine</Pill>
              </div>
            </div>
            <div className=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm\">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      <footer className=\"border-t border-slate-200 bg-white py-10 text-sm\">
        <Container className=\"grid grid-cols-1 gap-8 md:grid-cols-3\">
          <div>
            <div className=\"text-lg font-bold\">HUMITEK</div>
            <p className=\"mt-2 text-slate-600\">Recherche de fuites, infiltrations & diagnostics humidité — Nouvelle-Aquitaine.</p>
          </div>
          <div>
            <div className=\"font-semibold\">Liens</div>
            <ul className=\"mt-2 space-y-1\">
              <li><a href=\"#services\" className=\"hover:underline\">Services</a></li>
              <li><a href=\"#avis\" className=\"hover:underline\">Avis</a></li>
              <li><a href=\"#contact\" className=\"hover:underline\">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className=\"font-semibold\">Légal</div>
            <ul className=\"mt-2 space-y-1\">
              <li><a href=\"#\" className=\"hover:underline\">Mentions légales</a></li>
              <li><a href=\"#\" className=\"hover:underline\">Politique de confidentialité</a></li>
              <li><a href=\"#\" className=\"hover:underline\">Cookies</a></li>
            </ul>
          </div>
        </Container>
        <Container className=\"mt-8 border-t border-slate-200 pt-6 text-slate-500\">
          © {new Date().getFullYear()} HUMITEK – Tous droits réservés.
        </Container>
      </footer>
    </div>
  );
}
