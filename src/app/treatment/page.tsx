'use client';

import { Alert } from '@/components/ui/Alert';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { TREATMENTS } from '@/data/reference';
import { DISORDERS } from '@/data/disorders';
import type { DisorderType } from '@/types/pf4';

const DISORDER_LABELS: Record<DisorderType, string> = {
  cHIT: 'cHIT', aHIT: 'aHIT', SpHIT: 'SpHIT', VITT: 'VITT', MGTS: 'MGTS', chronicAutoimmune: 'Chronic',
};

function TreatmentCard({ treatment }: { treatment: typeof TREATMENTS[0] }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{treatment.name}</CardTitle>
          <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
            {treatment.category}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">{treatment.mechanism}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Indication</p>
            <p className="text-sm text-gray-700">{treatment.indication}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Dosing</p>
            <p className="text-sm text-gray-700">{treatment.dosing}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Advantages</p>
            <p className="text-sm text-gray-700">{treatment.advantages}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Cautions</p>
            <ul className="list-disc list-inside text-xs text-gray-600 space-y-0.5">
              {treatment.cautions.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-1.5">Applicable Disorders</p>
            <div className="flex flex-wrap gap-1.5">
              {treatment.forDisorders.map((d) => (
                <span key={d} className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                  {DISORDER_LABELS[d]}
                </span>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function AnticoagulationTab() {
  const anticoags = TREATMENTS.filter((t) => t.category === 'Anticoagulation');
  return (
    <div className="space-y-4">
      <Alert variant="warning" title="Stop All Heparin">
        Heparin (UFH and LMWH) is <strong>contraindicated</strong> in all anti-PF4 disorders.
        Switch to a non-heparin anticoagulant immediately. Heparin cessation alone is insufficient treatment.
      </Alert>
      {anticoags.map((t) => (
        <TreatmentCard key={t.key} treatment={t} />
      ))}
    </div>
  );
}

function ImmunomodulationTab() {
  const imms = TREATMENTS.filter((t) => t.category === 'Immunomodulation');
  return (
    <div className="space-y-4">
      <Alert variant="info" title="Beyond Anticoagulation">
        Anti-PF4 disorders with heparin-independent platelet activation (autoimmune HIT, SpHIT, VITT, MGTS)
        require <strong>FcγIIa receptor pathway blockade</strong> in addition to anticoagulation.
        High-dose IVIG is the mainstay for acute disease; BTK inhibitors for chronic disease.
      </Alert>
      {imms.map((t) => (
        <TreatmentCard key={t.key} treatment={t} />
      ))}
    </div>
  );
}

function MatrixTab() {
  const disorders: DisorderType[] = ['cHIT', 'aHIT', 'SpHIT', 'VITT', 'MGTS', 'chronicAutoimmune'];
  const treatments = TREATMENTS;

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Treatment recommendations by disorder and therapy.</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[900px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Treatment</th>
                {disorders.map((d) => (
                  <th key={d} className="py-3 px-2 text-center font-semibold text-gray-900">
                    {DISORDER_LABELS[d]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {treatments.map((t) => (
                <tr key={t.key} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-2 font-medium text-gray-900 text-xs">{t.name}</td>
                  {disorders.map((d) => {
                    const applicable = t.forDisorders.includes(d);
                    return (
                      <td key={d} className="py-3 px-2 text-center">
                        {applicable ? (
                          <span className="inline-block w-5 h-5 rounded-full bg-green-100 text-green-700 text-xs leading-5 font-bold">Y</span>
                        ) : (
                          <span className="inline-block w-5 h-5 rounded-full bg-gray-100 text-gray-400 text-xs leading-5">--</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Alert variant="warning" title="Authors' Preference">
        The authors favor antithrombin-dependent anticoagulants (fondaparinux, danaparoid) over direct
        thrombin inhibitors for most HIT patients, given the greater predictability of dose response.
        Neither is approved to treat HIT in the US; danaparoid is not available in the US.
      </Alert>
    </div>
  );
}

export default function TreatmentPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Treatment</h1>
        <p className="mt-2 text-sm text-gray-600">
          Anticoagulation, immunomodulation, and treatment matrix for anti-PF4 disorders.
        </p>
      </div>

      <Tabs defaultValue="matrix">
        <TabsList>
          <TabsTrigger value="matrix">Treatment Matrix</TabsTrigger>
          <TabsTrigger value="anticoag">Anticoagulation</TabsTrigger>
          <TabsTrigger value="immuno">Immunomodulation</TabsTrigger>
        </TabsList>

        <TabsContent value="matrix"><MatrixTab /></TabsContent>
        <TabsContent value="anticoag"><AnticoagulationTab /></TabsContent>
        <TabsContent value="immuno"><ImmunomodulationTab /></TabsContent>
      </Tabs>
    </div>
  );
}