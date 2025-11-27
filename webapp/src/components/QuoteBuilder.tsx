'use client';

import { useMemo, useState } from "react";
import { serviceCatalog, primaryServiceOrder } from "@/data/services";
import {
  calculateQuote,
  CompanySize,
  AutomationLevel,
  QuoteInput,
} from "@/lib/pricingEngine";

const sizeLabels: Record<CompanySize, string> = {
  startup: "Startup / TPE",
  sme: "PME en croissance",
  enterprise: "Grande entreprise",
};

const automationLabels: Record<AutomationLevel, string> = {
  standard: "Standard (supervision humaine)",
  augmentee: "Augmentée (copilot IA)",
  autonome: "Autonome (actions full-stack)",
};

const defaultSelection = primaryServiceOrder.slice(0, 2);
const contractOptions: QuoteInput["contractMonths"][] = [6, 12, 18];

export function QuoteBuilder() {
  const [selectedServices, setSelectedServices] =
    useState<QuoteInput["services"]>(defaultSelection);
  const [companySize, setCompanySize] =
    useState<QuoteInput["companySize"]>("sme");
  const [automationLevel, setAutomationLevel] =
    useState<QuoteInput["automationLevel"]>("augmentee");
  const [contractMonths, setContractMonths] =
    useState<QuoteInput["contractMonths"]>(12);
  const [adSpend, setAdSpend] = useState<number>(20000);
  const [addOns, setAddOns] = useState<QuoteInput["addOns"]>({
    eSignature: true,
    crmIntegration: true,
    bilingualSupport: true,
  });

  const quote = useMemo(
    () =>
      calculateQuote({
        services: selectedServices,
        companySize,
        automationLevel,
        contractMonths,
        adSpend,
        addOns,
      }),
    [selectedServices, companySize, automationLevel, contractMonths, adSpend, addOns],
  );

  const toggleService = (serviceId: QuoteInput["services"][number]) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  };

  const handleAddOnToggle = (key: keyof QuoteInput["addOns"]) => {
    setAddOns((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("fr-CA", {
      style: "currency",
      currency: "CAD",
      maximumFractionDigits: 0,
    }).format(value);

  const contractLabel = {
    6: "6 mois",
    12: "12 mois",
    18: "18 mois",
  } as const;

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl shadow-slate-200/40 backdrop-blur-sm">
      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
          Moteur de devis instantané
        </span>
        <h2 className="text-3xl font-semibold text-slate-900">
          Calculez un devis compétitif basé sur le marché nord-américain
        </h2>
        <p className="text-base text-slate-600">
          Sélectionnez les services IA, votre taille d&apos;équipe et le budget média mensuel.
          Le moteur applique automatiquement les remises contractuelles et compare le tarif
          au benchmark concurrentiel au Québec.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-slate-800">
              Services à inclure
            </h3>
            <p className="text-sm text-slate-500">
              Les scores de demande proviennent d&apos;une analyse des offres IA des agences québécoises et nord-américaines.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {primaryServiceOrder.map((serviceId) => {
                const service = serviceCatalog[serviceId];
                const checked = selectedServices.includes(serviceId);
                return (
                  <button
                    key={serviceId}
                    type="button"
                    onClick={() => toggleService(serviceId)}
                    className={`flex h-full flex-col rounded-2xl border p-4 text-left transition-all ${
                      checked
                        ? "border-indigo-500 bg-indigo-50 text-indigo-900 shadow-md"
                        : "border-slate-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{service.name}</span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        Demande&nbsp;{service.demandScore}/100
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{service.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                      {service.deliverables.slice(0, 3).map((deliverable) => (
                        <span
                          key={deliverable}
                          className="rounded-full border border-slate-200 bg-white px-2 py-1"
                        >
                          {deliverable}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                      <span>Base: {formatCurrency(service.basePrice)}/mois</span>
                      <span>Setup: {formatCurrency(service.setupFee)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Taille de l&apos;organisation
              </h3>
              <div className="mt-3 space-y-3">
                {(Object.keys(sizeLabels) as CompanySize[]).map((size) => (
                  <label
                    key={size}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-sm ${
                      companySize === size
                        ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                        : "border-slate-200"
                    }`}
                  >
                    <span>{sizeLabels[size]}</span>
                    <input
                      type="radio"
                      name="companySize"
                      className="accent-indigo-600"
                      checked={companySize === size}
                      onChange={() => setCompanySize(size)}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Niveau d&apos;automatisation IA
              </h3>
              <div className="mt-3 space-y-3">
                {(Object.keys(automationLabels) as AutomationLevel[]).map((level) => (
                  <label
                    key={level}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-sm ${
                      automationLevel === level
                        ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                        : "border-slate-200"
                    }`}
                  >
                    <span className="max-w-[70%]">{automationLabels[level]}</span>
                    <input
                      type="radio"
                      name="automationLevel"
                      className="accent-indigo-600"
                      checked={automationLevel === level}
                      onChange={() => setAutomationLevel(level)}
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Budget média mensuel
                </h3>
                <span className="text-xs font-semibold text-indigo-600">
                  {formatCurrency(adSpend)}
                </span>
              </div>
              <input
                type="range"
                min={5000}
                max={150000}
                step={1000}
                value={adSpend}
                onChange={(event) => setAdSpend(Number(event.target.value))}
                className="mt-4 w-full accent-indigo-600"
              />
              <div className="mt-2 flex justify-between text-xs text-slate-500">
                <span>5 000 $</span>
                <span>150 000 $</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Durée du mandat (remise appliquée)
              </h3>
              <div className="mt-3 flex gap-2">
                {contractOptions.map((duration) => (
                  <button
                    key={duration}
                    type="button"
                    onClick={() => setContractMonths(duration)}
                    className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                      contractMonths === duration
                        ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                        : "border-slate-200 hover:border-indigo-200"
                    }`}
                  >
                    {contractLabel[duration]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Modules complémentaires
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              <label className="flex cursor-pointer flex-col gap-3 rounded-xl border border-slate-200 p-4 text-sm hover:border-indigo-200">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-semibold text-slate-700">
                    Signature électronique
                  </span>
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-indigo-600"
                    checked={addOns.eSignature}
                    onChange={() => handleAddOnToggle("eSignature")}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  Automatisation DocuSign/Notarius pour valider les cahiers des charges.
                </p>
                <span className="text-xs font-semibold text-indigo-600">
                  +120 $/mois | +160 $ setup
                </span>
              </label>

              <label className="flex cursor-pointer flex-col gap-3 rounded-xl border border-slate-200 p-4 text-sm hover:border-indigo-200">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-semibold text-slate-700">CRM & paiements</span>
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-indigo-600"
                    checked={addOns.crmIntegration}
                    onChange={() => handleAddOnToggle("crmIntegration")}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  Intégration HubSpot/Salesforce + automatisation Stripe et comptes clients.
                </p>
                <span className="text-xs font-semibold text-indigo-600">
                  +240 $/mois | +420 $ setup
                </span>
              </label>

              <label className="flex cursor-pointer flex-col gap-3 rounded-xl border border-slate-200 p-4 text-sm hover:border-indigo-200">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-semibold text-slate-700">Support bilingue</span>
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-indigo-600"
                    checked={addOns.bilingualSupport}
                    onChange={() => handleAddOnToggle("bilingualSupport")}
                  />
                </div>
                <p className="text-xs text-slate-500">
                  Accès à des équipes dédiées FR/EN et portails clients personnalisés.
                </p>
                <span className="text-xs font-semibold text-indigo-600">
                  +180 $/mois
                </span>
              </label>
            </div>
          </div>
        </div>

        <aside className="flex flex-col gap-5 rounded-3xl border border-indigo-100 bg-gradient-to-b from-indigo-50 via-white to-white p-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
              Votre devis
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              Calcul instantané par rapport aux benchmarks concurrents nord-américains.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-md shadow-indigo-100">
            <span className="text-xs uppercase tracking-[0.3em] text-indigo-400">
              Mensuel
            </span>
            <p className="mt-2 text-4xl font-semibold text-slate-900">
              {formatCurrency(quote.monthlyFee)}
            </p>
            <p className="text-xs text-slate-500">
              Inclut frais de gestion média {Math.round(quote.managementFeeRate * 100)}%
              + remises pour {contractMonths} mois.
            </p>

            <div className="mt-5 grid gap-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Tarif moyen du marché</span>
                <span className="font-semibold text-slate-800">
                  {formatCurrency(quote.competitorAverage)}
                </span>
              </div>
              <div className="flex items-center justify-between text-emerald-600">
                <span>Économie vs concurrence</span>
                <span className="font-semibold">
                  {formatCurrency(quote.savingsVsMarket)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Frais d&apos;implantation</span>
                <span className="font-semibold text-slate-800">
                  {formatCurrency(quote.setupFee)}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-white p-5 text-sm text-slate-600 shadow-sm">
            <h4 className="font-semibold text-slate-800">Roadmap de valeur</h4>
            <ul className="mt-3 space-y-2">
              <li>
                • Point d&apos;équilibre estimé sous{" "}
                <span className="font-semibold text-slate-900">
                  {Math.round(quote.paybackPeriodWeeks)} semaines
                </span>
              </li>
              <li>
                • Contrat digital signé via{" "}
                <span className="font-semibold text-slate-900">DocuSign</span> et
                archivage automatique.
              </li>
              <li>
                • Portail client livré sous 7 jours ouvrables avec cahier des charges.
              </li>
              <li>• Paiements sécurisés Stripe/ACH activés dès la signature.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-dashed border-indigo-200 bg-indigo-50/70 p-4 text-xs text-slate-600">
            <p>
              Chaque devis est synchronisé avec le CRM client. Dès la validation, les
              séquences d&apos;onboarding, les automatisations marketing et les dashboards
              exécutifs sont activés sans intervention manuelle.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
