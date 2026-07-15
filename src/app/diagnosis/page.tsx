'use client';

import { Alert } from '@/components/ui/Alert';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { ASSAYS } from '@/data/reference';

function ImmunoassaysTab() {
  const immunoassays = ASSAYS.filter((a) => a.category === 'immunoassay');
  return (
    <div className="space-y-4">
      <Alert variant="info" title="Immunoassays (Screening)">
        Immunoassays detect anti-PF4 antibodies but do NOT confirm platelet activation.
        Higher optical density in PF4-polyanion ELISAs correlates with higher probability of
        positive platelet-activation tests. Rapid immunoassays may miss VITT antibodies.
      </Alert>
      <div className="space-y-4">
        {immunoassays.map((assay) => (
          <Card key={assay.key}>
            <CardHeader>
              <CardTitle className="text-base">{assay.name}</CardTitle>
              <p className="text-sm text-gray-500">{assay.description}</p>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-4 gap-3 mb-3">
                <div className="rounded-md bg-red-50 border border-red-200 p-2 text-center">
                  <p className="text-xs font-semibold text-red-700 uppercase mb-0.5">HIT</p>
                  <p className="text-xs text-red-900 font-medium">{assay.detectsHIT}</p>
                </div>
                <div className="rounded-md bg-violet-50 border border-violet-200 p-2 text-center">
                  <p className="text-xs font-semibold text-violet-700 uppercase mb-0.5">VITT</p>
                  <p className="text-xs text-violet-900 font-medium">{assay.detectsVITT}</p>
                </div>
                <div className="rounded-md bg-teal-50 border border-teal-200 p-2 text-center">
                  <p className="text-xs font-semibold text-teal-700 uppercase mb-0.5">Chronic</p>
                  <p className="text-xs text-teal-900 font-medium">{assay.detectsChronic}</p>
                </div>
                <div className="rounded-md bg-gray-50 border border-gray-200 p-2 text-center">
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-0.5">Turnaround</p>
                  <p className="text-xs text-gray-800 font-medium">{assay.turnaround}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 italic">{assay.notes}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ActivationAssaysTab() {
  const activation = ASSAYS.filter((a) => a.category === 'activation');
  return (
    <div className="space-y-4">
      <Alert variant="warning" title="Platelet Activation Assays (Confirmatory)">
        Functional assays are more specific than immunoassays for diagnosing pathogenic anti-PF4
        disorders. They detect actual platelet activation, not just antibody presence.
        <br /><br />
        <strong>Critical:</strong> Obtain samples for functional tests BEFORE administering IVIG —
        IVIG interferes with platelet activation assays.
      </Alert>
      <div className="space-y-4">
        {activation.map((assay) => (
          <Card key={assay.key}>
            <CardHeader>
              <CardTitle className="text-base">{assay.name}</CardTitle>
              <p className="text-sm text-gray-500">{assay.description}</p>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-4 gap-3 mb-3">
                <div className="rounded-md bg-red-50 border border-red-200 p-2 text-center">
                  <p className="text-xs font-semibold text-red-700 uppercase mb-0.5">HIT</p>
                  <p className="text-xs text-red-900 font-medium">{assay.detectsHIT}</p>
                </div>
                <div className="rounded-md bg-violet-50 border border-violet-200 p-2 text-center">
                  <p className="text-xs font-semibold text-violet-700 uppercase mb-0.5">VITT</p>
                  <p className="text-xs text-violet-900 font-medium">{assay.detectsVITT}</p>
                </div>
                <div className="rounded-md bg-teal-50 border border-teal-200 p-2 text-center">
                  <p className="text-xs font-semibold text-teal-700 uppercase mb-0.5">Chronic</p>
                  <p className="text-xs text-teal-900 font-medium">{assay.detectsChronic}</p>
                </div>
                <div className="rounded-md bg-gray-50 border border-gray-200 p-2 text-center">
                  <p className="text-xs font-semibold text-gray-600 uppercase mb-0.5">Turnaround</p>
                  <p className="text-xs text-gray-800 font-medium">{assay.turnaround}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 italic">{assay.notes}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AlgorithmTab() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Diagnostic Algorithm</h3>

      <div className="space-y-3">
        {[
          { n: 1, title: 'Clinical Suspicion', text: 'Thrombocytopenia + thrombosis, especially 5–30 days after heparin, vaccine, surgery, or infection. Check D-dimer, fibrinogen.' },
          { n: 2, title: 'Screen with Immunoassay', text: 'PF4-polyanion ELISA or rapid chemiluminescence/latex immunoassay. If negative and high suspicion → consider fluid-phase PF4 ELISA (for VITT).' },
          { n: 3, title: 'Confirm with Platelet Activation Assay', text: 'SRA (with heparin) for HIT. PF4-SRA or PIPA for VITT/heparin-independent disorders. Heparin-independent activation = autoimmune HIT, SpHIT, VITT, or chronic.' },
          { n: 4, title: 'Special Testing for Chronic Disorders', text: 'SPEP-immunoelectrophoresis if recurrent thrombosis/refractory to anticoagulation. M protein with anti-PF4 reactivity = MGTS.' },
          { n: 5, title: 'Sample Timing', text: 'Draw functional assay samples BEFORE IVIG. Heparin can cause false negatives in VITT antibody tests.' },
        ].map((step) => (
          <div key={step.n} className="rounded-lg border border-gray-200 bg-white p-4">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex-shrink-0">
                {step.n}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">{step.title}</h4>
                <p className="text-sm text-gray-600">{step.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Alert variant="error" title="Critical Pitfalls">
        <ul className="list-disc list-inside space-y-1 mt-1">
          <li>Rapid immunoassays detect HIT but <strong>miss VITT antibodies</strong> without PF4 enhancement</li>
          <li>Standard SRA (with heparin) can be <strong>negative in VITT</strong> — need PF4-SRA</li>
          <li>Heparin in the assay can cause <strong>false negatives in VITT</strong> antibody tests</li>
          <li>IVIG administered before sampling <strong>interferes with functional assays</strong></li>
          <li>~3–5% of healthy population has low-titer anti-PF4 antibodies (background prevalence)</li>
        </ul>
      </Alert>
    </div>
  );
}

export default function DiagnosisPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Diagnosis</h1>
        <p className="mt-2 text-sm text-gray-600">
          Antibody assays, activation assays, and diagnostic algorithm for anti-PF4 disorders.
        </p>
      </div>

      <Tabs defaultValue="algorithm">
        <TabsList>
          <TabsTrigger value="algorithm">Algorithm</TabsTrigger>
          <TabsTrigger value="immunoassays">Immunoassays</TabsTrigger>
          <TabsTrigger value="activation">Activation Assays</TabsTrigger>
        </TabsList>

        <TabsContent value="algorithm"><AlgorithmTab /></TabsContent>
        <TabsContent value="immunoassays"><ImmunoassaysTab /></TabsContent>
        <TabsContent value="activation"><ActivationAssaysTab /></TabsContent>
      </Tabs>
    </div>
  );
}