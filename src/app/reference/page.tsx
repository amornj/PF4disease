'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { DISORDERS, DISORDER_ORDER } from '@/data/disorders';
import { ASSAYS, TREATMENTS, TRIGGERS } from '@/data/reference';

function DisordersTableTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Summary of all anti-PF4 disorders.</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[900px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Disorder</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Trigger</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Course</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Antibody Reactivity</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Thrombosis</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Onset</th>
              </tr>
            </thead>
            <tbody>
              {DISORDER_ORDER.map((key) => {
                const d = DISORDERS[key];
                return (
                  <tr key={key} className={`border-b border-gray-100 ${d.bgColor}`}>
                    <td className="py-3 px-2 font-bold" style={{ color: d.color }}>{d.label}</td>
                    <td className="py-3 px-2 text-xs text-gray-700 max-w-[150px]">{d.trigger}</td>
                    <td className="py-3 px-2 text-xs text-gray-700">{d.timeCourse === 'acute' ? 'Acute' : 'Chronic'}</td>
                    <td className="py-3 px-2 text-xs text-gray-700">{d.antibodyReactivity}</td>
                    <td className="py-3 px-2 text-xs text-gray-700 max-w-[150px]">{d.thrombosisRate}</td>
                    <td className="py-3 px-2 text-xs text-gray-700 max-w-[120px]">{d.onset}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AssaysTableTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">All diagnostic assays and their reactivity profiles.</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[900px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Assay</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Type</th>
                <th className="py-3 px-2 text-center font-semibold text-gray-900">HIT</th>
                <th className="py-3 px-2 text-center font-semibold text-gray-900">VITT</th>
                <th className="py-3 px-2 text-center font-semibold text-gray-900">Chronic</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Turnaround</th>
              </tr>
            </thead>
            <tbody>
              {ASSAYS.map((a) => (
                <tr key={a.key} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-2 font-medium text-gray-900 text-xs">{a.name}</td>
                  <td className="py-3 px-2">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${a.category === 'immunoassay' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                      {a.category === 'immunoassay' ? 'Immuno' : 'Activation'}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center text-xs">{a.detectsHIT}</td>
                  <td className="py-3 px-2 text-center text-xs">{a.detectsVITT}</td>
                  <td className="py-3 px-2 text-center text-xs">{a.detectsChronic}</td>
                  <td className="py-3 px-2 text-xs text-gray-700">{a.turnaround}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TreatmentsTableTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">All treatment options and applicable disorders.</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[800px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Treatment</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Category</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Indication</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Disorders</th>
              </tr>
            </thead>
            <tbody>
              {TREATMENTS.map((t) => (
                <tr key={t.key} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-2 font-medium text-gray-900 text-xs">{t.name}</td>
                  <td className="py-3 px-2 text-xs text-gray-700">{t.category}</td>
                  <td className="py-3 px-2 text-xs text-gray-600 max-w-[200px]">{t.indication}</td>
                  <td className="py-3 px-2">
                    <div className="flex flex-wrap gap-1">
                      {t.forDisorders.map((d) => (
                        <span key={d} className="inline-flex items-center rounded bg-blue-50 px-1.5 py-0.5 text-xs text-blue-700">
                          {DISORDERS[d].label}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TriggersTableTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Triggers and associated disorders.</p>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
          <table className="min-w-[700px] w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Trigger</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Description</th>
                <th className="py-3 px-2 text-left font-semibold text-gray-900">Disorders</th>
              </tr>
            </thead>
            <tbody>
              {TRIGGERS.map((t) => (
                <tr key={t.key} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-2 font-medium text-gray-900 text-xs">{t.label}</td>
                  <td className="py-3 px-2 text-xs text-gray-600 max-w-[250px]">{t.description}</td>
                  <td className="py-3 px-2">
                    <div className="flex flex-wrap gap-1">
                      {t.associatedDisorders.map((d) => (
                        <span key={d} className="inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700">
                          {DISORDERS[d].label}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KeyPointsTab() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-5">
        <h3 className="font-bold text-blue-900 mb-3">Key Points from the Review</h3>
        <ul className="list-disc list-inside text-sm text-blue-800 space-y-2">
          <li>HIT should be considered when thrombosis, thrombocytopenia (or decreasing platelet count), or both occur ≥5 days after heparin initiation — onset can occur even after heparin is stopped.</li>
          <li>Only a subset of anti-PF4-polyanion antibodies detected by immunoassay can activate platelets through FcγIIa receptors — platelet-activation assays are more specific for diagnosis.</li>
          <li>Autoimmune HIT indicates highly pathologic antibodies with both heparin-dependent and heparin-independent platelet-activating properties, causing atypical clinical and laboratory features.</li>
          <li>VITT, adenovirus-induced immune thrombocytopenia and thrombosis, and VITT-like MGTS feature distinct platelet-activating anti-PF4 antibodies warranting different diagnostic pathways.</li>
          <li>Anti-PF4 disorder variants other than classic HIT involve heparin-independent platelet-activating antibodies, necessitating anticoagulation PLUS Fc-receptor blockade (IVIG for acute, BTK inhibitors for chronic).</li>
        </ul>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-5">
        <h3 className="font-bold text-amber-900 mb-3">Clinical Pearls</h3>
        <ul className="list-disc list-inside text-sm text-amber-800 space-y-1">
          <li>LMWH has 50–90% lower HIT risk than UFH</li>
          <li>Focus on relative decrease in platelet count, not just absolute count</li>
          <li>Heparin cessation alone is insufficient — initiate non-heparin anticoagulation</li>
          <li>Screen for DVT with strong clinical suspicion in HIT</li>
          <li>Avoid intravascular devices when possible (nidus for thrombosis)</li>
          <li>Consider pre-VITT with severe headache + thrombocytopenia + high D-dimer</li>
          <li>SPEP-immunoelectrophoresis in unexplained chronic/recurrent thrombocytopenia or treatment-refractory thrombosis</li>
          <li>~3–5% of healthy population has low-titer anti-PF4 antibodies (background)</li>
        </ul>
      </div>
    </div>
  );
}

export default function ReferencePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Quick Reference</h1>
        <p className="mt-2 text-sm text-gray-600">
          All tables from the NEJM review in one place.
        </p>
      </div>

      <Tabs defaultValue="keypoints">
        <TabsList>
          <TabsTrigger value="keypoints">Key Points</TabsTrigger>
          <TabsTrigger value="disorders">Disorders</TabsTrigger>
          <TabsTrigger value="assays">Assays</TabsTrigger>
          <TabsTrigger value="treatments">Treatments</TabsTrigger>
          <TabsTrigger value="triggers">Triggers</TabsTrigger>
        </TabsList>

        <TabsContent value="keypoints"><KeyPointsTab /></TabsContent>
        <TabsContent value="disorders"><DisordersTableTab /></TabsContent>
        <TabsContent value="assays"><AssaysTableTab /></TabsContent>
        <TabsContent value="treatments"><TreatmentsTableTab /></TabsContent>
        <TabsContent value="triggers"><TriggersTableTab /></TabsContent>
      </Tabs>
    </div>
  );
}