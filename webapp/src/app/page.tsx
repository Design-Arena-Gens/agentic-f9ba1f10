import { competitors, competitorBenchmarks } from "@/data/competitors";
import { automationBlueprint } from "@/data/automation";
import { socialPackages } from "@/data/campaigns";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import {
  getServiceDemandRanking,
  getCompetitiveInsights,
} from "@/lib/pricingEngine";

const serviceRanking = getServiceDemandRanking();
const { cheapest, highestAutomation } = getCompetitiveInsights();

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.45),_transparent_55%)]" />
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-24 pt-32">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-indigo-200">
              Intelligence Marketing Nord-Américaine
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-6xl">
              Plateforme Marketing Digital IA dédiée au marché québécois et nord-américain
            </h1>
            <p className="text-lg text-slate-200">
              Analyse concurrentielle approfondie, services IA les plus demandés, tarification
              dynamique et automatisations intégrales — prêts à être déployés sur vos campagnes
              sociales et à sécuriser des mandats avec signature électronique.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-indigo-400/20 bg-white/10 p-5 shadow-lg shadow-indigo-500/10 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-200">
                Benchmark moyen
              </p>
              <p className="mt-3 text-3xl font-semibold text-white">
                {new Intl.NumberFormat("fr-CA", {
                  style: "currency",
                  currency: "CAD",
                  maximumFractionDigits: 0,
                }).format(competitorBenchmarks.averageRetainer)}
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Retainer mensuel moyen observé auprès des agences IA en Amérique du Nord.
              </p>
            </div>
            <div className="rounded-2xl border border-indigo-400/20 bg-white/10 p-5 shadow-lg shadow-indigo-500/10 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-200">
                Setup moyen
              </p>
              <p className="mt-3 text-3xl font-semibold text-white">
                {new Intl.NumberFormat("fr-CA", {
                  style: "currency",
                  currency: "CAD",
                  maximumFractionDigits: 0,
                }).format(competitorBenchmarks.averageSetupFee)}
              </p>
              <p className="mt-2 text-sm text-slate-200">
                Frais d&apos;implantation facturés pour activer les workflows IA et les portails clients.
              </p>
            </div>
            <div className="rounded-2xl border border-indigo-400/20 bg-white/10 p-5 shadow-lg shadow-indigo-500/10 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-200">
                Automatisation
              </p>
              <p className="mt-3 text-3xl font-semibold text-white">95%</p>
              <p className="mt-2 text-sm text-slate-200">
                Niveau de tâches automatisées visé (onboarding, devis, signatures, paiements, reporting).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-white py-20 text-slate-900">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Cartographie concurrentielle
            </span>
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <h2 className="text-3xl font-semibold text-slate-900">
                  Les agences IA qui dominent au Québec et en Amérique du Nord
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Analyse des forces, modèles tarifaires et profondeur d&apos;automatisation des
                  principaux acteurs. Les insights guident la définition de nos offres et
                  l&apos;agressivité tarifaire basée sur nos algorithmes de devis.
                </p>
              </div>
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 text-sm text-slate-600">
                <p>
                  <span className="font-semibold text-slate-900">{cheapest.name}</span> propose
                  le positionnement le plus abordable mais sans adaptation linguistique.{" "}
                  <span className="font-semibold text-slate-900">
                    {highestAutomation?.name}
                  </span>{" "}
                  se distingue sur l&apos;automatisation mais reste limité sur la publicité sociale.
                  Notre moteur combine prix optimisés et couverture complète des canaux.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40">
            <table className="min-w-full divide-y divide-slate-200 bg-white text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-4 py-3">Agence</th>
                  <th className="px-4 py-3">Caractéristique clef</th>
                  <th className="px-4 py-3">Retainer moyen</th>
                  <th className="px-4 py-3">Automatisation</th>
                  <th className="px-4 py-3">Présence QC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {competitors.map((competitor) => (
                  <tr key={competitor.name} className="bg-white">
                    <td className="px-4 py-4 align-top">
                      <div className="font-semibold text-slate-900">
                        {competitor.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {competitor.headquarters}
                      </div>
                      <div className="mt-2 text-xs text-slate-500">
                        {competitor.focus}
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <ul className="space-y-1 text-xs text-slate-500">
                        {competitor.signatureStrengths.map((strength) => (
                          <li key={strength}>• {strength}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <div className="font-semibold text-slate-900">
                        {new Intl.NumberFormat("fr-CA", {
                          style: "currency",
                          currency: "CAD",
                          maximumFractionDigits: 0,
                        }).format(competitor.averageMonthlyRetainer)}
                      </div>
                      <div className="text-xs text-slate-500">
                        Setup:{" "}
                        {new Intl.NumberFormat("fr-CA", {
                          style: "currency",
                          currency: "CAD",
                          maximumFractionDigits: 0,
                        }).format(competitor.setupFee)}
                      </div>
                      <div className="mt-2 text-xs uppercase tracking-wide text-indigo-500">
                        {competitor.pricingModel}
                      </div>
                    </td>
                    <td className="px-4 py-4 align-top">
                      <span className="inline-flex rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                        {competitor.automationDepth}
                      </span>
                      <p className="mt-2 text-xs text-slate-500">{competitor.notes}</p>
                    </td>
                    <td className="px-4 py-4 align-top text-xs text-slate-500">
                      {competitor.quebecPresence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 text-slate-900">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Services à forte traction
            </span>
            <h2 className="text-3xl font-semibold text-slate-900">
              Priorités d&apos;offre basées sur la demande réelle
            </h2>
            <p className="max-w-3xl text-base text-slate-600">
              Les services ci-dessous s&apos;alignent sur les attentes des entreprises québécoises,
              des scale-ups nord-américaines et des besoins en social ads. Le moteur de devis
              calcule automatiquement les combinaisons gagnantes.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {serviceRanking.map((service) => (
              <div
                key={service.id}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/70"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {service.name}
                  </h3>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                    Demande {service.demandScore}/100
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">{service.description}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-500">
                  <div>
                    <dt className="uppercase tracking-wide">Retainer</dt>
                    <dd className="font-semibold text-slate-800">
                      {new Intl.NumberFormat("fr-CA", {
                        style: "currency",
                        currency: "CAD",
                        maximumFractionDigits: 0,
                      }).format(service.basePrice)}
                      /mois
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wide">Setup</dt>
                    <dd className="font-semibold text-slate-800">
                      {new Intl.NumberFormat("fr-CA", {
                        style: "currency",
                        currency: "CAD",
                        maximumFractionDigits: 0,
                      }).format(service.setupFee)}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wide">ROI</dt>
                    <dd className="font-semibold text-slate-800">
                      {service.roiWindow}
                    </dd>
                  </div>
                </dl>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable}>• {deliverable}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white via-indigo-50 to-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <QuoteBuilder />
        </div>
      </section>

      <section className="bg-white py-20 text-slate-900">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
              Campagnes sociales IA
            </span>
            <h2 className="text-3xl font-semibold text-slate-900">
              Packages prêts à activer pour la publicité sur les réseaux sociaux
            </h2>
            <p className="max-w-3xl text-base text-slate-600">
              Chaque package combine ciblage IA, production créative et gestion du budget média
              avec reporting automatisé. Optimisé pour TikTok, Meta, LinkedIn et YouTube.
            </p>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {socialPackages.map((pack) => (
              <div
                key={pack.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm shadow-slate-200"
              >
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{pack.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{pack.focus}</p>
                  <div className="mt-4 text-xs text-slate-500">
                    <p className="font-semibold uppercase tracking-wide text-slate-600">
                      Audiences prioritaires
                    </p>
                    <ul className="mt-2 space-y-1">
                      {pack.audiences.map((audience) => (
                        <li key={audience}>• {audience}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-4 text-xs text-slate-500">
                    <p className="font-semibold uppercase tracking-wide text-slate-600">
                      Livrables
                    </p>
                    <ul className="mt-2 space-y-1">
                      {pack.deliverables.map((deliverable) => (
                        <li key={deliverable}>• {deliverable}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-indigo-200 bg-white p-4 text-xs text-slate-500">
                  <p>
                    <span className="font-semibold text-slate-800">
                      Budget média conseillé:
                    </span>{" "}
                    {pack.monthlySpendRange}
                  </p>
                  <p className="mt-2">
                    <span className="font-semibold text-slate-800">Frais de gestion:</span>{" "}
                    {pack.managementFee}
                  </p>
                  <p className="mt-2 font-semibold text-indigo-600">{pack.differentiator}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-20 text-slate-100">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300">
              Automatisation de bout en bout
            </span>
            <h2 className="text-3xl font-semibold text-white">
              Workflows intelligents pour livrer sans friction
            </h2>
            <p className="max-w-3xl text-base text-slate-300">
              Dès qu&apos;un prospect valide une offre, les automatisations orchestrent le
              cahier des charges, la signature numérique, l&apos;activation du portail et les paiements.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {automationBlueprint.map((play) => (
              <div
                key={play.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-indigo-500/40 bg-slate-950/60 p-6"
              >
                <div>
                  <h3 className="text-xl font-semibold text-white">{play.name}</h3>
                  <p className="mt-2 text-xs uppercase tracking-wide text-indigo-300">
                    Automatisé à {play.automationRate}
                  </p>
                  <p className="mt-3 text-sm text-slate-300">{play.description}</p>
                  <div className="mt-4 text-xs text-slate-400">
                    <p className="font-semibold uppercase tracking-wide text-indigo-200">
                      Déclencheur
                    </p>
                    <p className="mt-1">{play.trigger}</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3 text-xs text-slate-400">
                  <div>
                    <p className="font-semibold uppercase tracking-wide text-indigo-200">
                      Toolstack
                    </p>
                    <p className="mt-1">{play.toolstack.join(" · ")}</p>
                  </div>
                  <div>
                    <p className="font-semibold uppercase tracking-wide text-indigo-200">
                      KPI pilotés
                    </p>
                    <p className="mt-1">{play.kpis.join(" · ")}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 text-slate-900">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">
                Expérience client automatisée
              </span>
              <h2 className="text-3xl font-semibold text-slate-900">
                Portail client centralisé pour cahier des charges et suivi
              </h2>
              <p className="text-base text-slate-600">
                Chaque client dispose d&apos;un espace sécurisé qui conserve le cahier des charges,
                la documentation stratégique et les devis. Les signatures électroniques sont
                intégrées et déclenchent les paiements automatiques.
              </p>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>
                  • Création de compte self-service avec vérification d&apos;identité et synchronisation CRM.
                </li>
                <li>
                  • Cahiers des charges dynamiques générés en FR/EN, validés par signature DocuSign.
                </li>
                <li>
                  • Planning des campagnes sociales + contenu génératif accessible en temps réel.
                </li>
                <li>
                  • Historique des livrables, tickets et indicateurs clé dans un tableau de bord unique.
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
              <h3 className="text-xl font-semibold text-slate-900">
                Stack paiements & conformité
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                Les mandats sont activés sans intervention manuelle grâce à des intégrations natives.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-600">
                <li>
                  • <span className="font-semibold text-slate-900">Stripe</span> pour paiements cartes, ACH et virements CAD/USD.
                </li>
                <li>
                  • <span className="font-semibold text-slate-900">GoCardless</span> pour débits préautorisés au Québec.
                </li>
                <li>
                  • <span className="font-semibold text-slate-900">QuickBooks</span> pour la facturation automatisée et rapprochement comptable.
                </li>
                <li>
                  • Alertes conformité RGPD/LPRPDE orchestrées via HubSpot & Notion.
                </li>
              </ul>
              <div className="mt-6 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50 p-5 text-xs text-slate-600">
                <p>
                  Dès la signature, les paiements récurrents sont programmés, les accès portail envoyés
                  et les campagnes sociales planifiées. L&apos;équipe n&apos;intervient que pour la validation créative.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950 py-12 text-center text-sm text-slate-400">
        <p>
          © {new Date().getFullYear()} Agence IA Marketing — Prête pour un déploiement Vercel,
          automatisée de la prospection jusqu&apos;au paiement.
        </p>
      </footer>
    </main>
  );
}
