'use client';

import { Alert } from '@/components/ui/Alert';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { PATHOGENESIS_STEPS } from '@/data/reference';

export default function OverviewPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Overview</h1>
        <p className="mt-2 text-sm text-gray-600">
          PF4 structure, immunopathogenesis, and the unifying mechanism of platelet-activating anti-PF4 disorders.
        </p>
      </div>

      {/* PF4 Structure */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Platelet Factor 4 (PF4)</CardTitle>
          <p className="text-sm text-gray-500">
            A 32-kDa cationic tetrameric chemokine from platelet alpha granules. Central to all anti-PF4 disorders.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Structure</h4>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                <li>Tetramer of four 70-amino-acid monomers</li>
                <li>5 nm diameter globular protein</li>
                <li>Ring of positively charged amino acids (the "equator")</li>
                <li>2 histidine, 3 arginine, 8 lysine residues per monomer</li>
                <li>Each epitope expressed at least twice (tetrameric)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Function</h4>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                <li>Abundant in platelet alpha granules</li>
                <li>Lining the glycocalyx of endothelial cells</li>
                <li>Role in inflammatory processes</li>
                <li>Antimicrobial host defense</li>
                <li>Strong positive charge → tetramers repel each other (zeta potential)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Iceberg Model */}
      <Alert variant="info" title="The Iceberg Model (HIT)">
        <p className="mb-2">
          In HIT, most anti-PF4-heparin antibodies formed are <strong>non-pathogenic</strong>.
          Only a minority of IgG class antibodies — the "tip of the iceberg" — can activate
          platelets and cause clinical HIT.
        </p>
        <p>
          In contrast, VITT shows <strong>no iceberg phenomenon</strong>: if VITT antibodies form,
          they are always highly pathogenic.
        </p>
      </Alert>

      {/* Pathogenesis Steps */}
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Immunopathogenesis: 5 Steps</h2>
      <div className="space-y-4">
        {PATHOGENESIS_STEPS.map((step) => (
          <div key={step.step} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-100 text-red-700 font-bold text-lg flex-shrink-0">
                {step.step}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-700 mb-2">{step.description}</p>
                <p className="text-xs text-gray-500">{step.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* HIT vs VITT Comparison */}
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">HIT vs. VITT: Key Differences</h2>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[700px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-3 text-left font-semibold text-gray-900">Feature</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">HIT</th>
                <th className="py-3 px-3 text-left font-semibold text-gray-900">VITT</th>
              </tr>
            </thead>
            <tbody>
              {[
                { f: 'Antibody target', hit: 'PF4–heparin complexes (conformational neoantigens)', vitt: 'PF4 directly (heparin-binding site)' },
                { f: 'Trigger', hit: 'Heparin exposure', vitt: 'Adenoviral vector vaccine or natural adenovirus' },
                { f: 'Heparin needed?', hit: 'Yes (heparin-dependent)', vitt: 'No (heparin-independent)' },
                { f: 'Iceberg model', hit: 'Yes — most antibodies non-pathogenic', vitt: 'No — antibodies always pathogenic' },
                { f: 'Antibody nature', hit: 'Polyclonal + some monoclonal IgG', vitt: 'Monoclonal/oligoclonal IgG' },
                { f: 'Genetic predisposition', hit: 'Not identified', vitt: 'IGLV3-21*02/*03 haplotype + K31E mutation' },
                { f: 'Thrombosis sites', hit: 'DVT, PE (venous > arterial)', vitt: 'CVST (50%), splanchnic (20%), multisite (25%)' },
                { f: 'Thrombosis rate', hit: '40–70%', vitt: '>95%' },
                { f: 'After first dose?', hit: 'N/A', vitt: 'Almost exclusively after first vaccine dose' },
                { f: 'Rapid immunoassays', hit: 'Detect HIT', vitt: 'May miss VITT (need PF4 enhancement)' },
                { f: 'Platelet activation', hit: 'SRA positive (heparin-dependent)', vitt: 'SRA negative → PF4-SRA positive' },
                { f: 'IVIG role', hit: 'For heparin-independent variants only', vitt: 'Key adjunctive therapy' },
              ].map((row) => (
                <tr key={row.f} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-3 font-medium text-gray-900">{row.f}</td>
                  <td className="py-3 px-3 text-gray-700">{row.hit}</td>
                  <td className="py-3 px-3 text-gray-700">{row.vitt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}