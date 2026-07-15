'use client';

import { Alert } from '@/components/ui/Alert';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { DISORDERS, DISORDER_ORDER } from '@/data/disorders';
import { TRIGGERS } from '@/data/reference';
import type { DisorderType } from '@/types/pf4';

function DisorderCard({ type }: { type: DisorderType }) {
  const d = DISORDERS[type];
  return (
    <div className={`rounded-lg border p-5 ${d.borderColor} ${d.bgColor}`}>
      <div className="flex items-center gap-3 mb-4">
        <span className="flex items-center justify-center px-3 py-1.5 rounded-lg bg-white shadow-sm font-bold text-sm" style={{ color: d.color }}>
          {d.label}
        </span>
        <div>
          <h3 className="font-bold text-gray-900 text-base">{d.fullLabel}</h3>
          <p className="text-xs text-gray-500">
            {d.timeCourse === 'acute' ? 'Acute' : 'Chronic'} · {d.antibodyReactivity === 'heparin-dependent' ? 'Heparin-dependent' : d.antibodyReactivity === 'heparin-independent' ? 'Heparin-independent' : 'Mixed reactivity'}
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-700 mb-4">{d.shortDescription}</p>

      <div className="grid sm:grid-cols-2 gap-3 mb-3">
        <div className="rounded-md bg-white/60 p-3">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Trigger</p>
          <p className="text-xs text-gray-700">{d.trigger}</p>
        </div>
        <div className="rounded-md bg-white/60 p-3">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Onset</p>
          <p className="text-xs text-gray-700">{d.onset}</p>
        </div>
        <div className="rounded-md bg-white/60 p-3">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Incidence</p>
          <p className="text-xs text-gray-700">{d.incidence}</p>
        </div>
        <div className="rounded-md bg-white/60 p-3">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Thrombosis Rate</p>
          <p className="text-xs text-gray-700">{d.thrombosisRate}</p>
        </div>
      </div>

      <div className="mt-3">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-1.5">Key Clinical Features</p>
        <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5">
          {d.keyFeatures.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </div>

      <div className="mt-3">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-1.5">Clinical Notes</p>
        <ul className="list-disc list-inside text-xs text-gray-600 space-y-0.5">
          {d.clinicalNotes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AllDisordersTab() {
  return (
    <div className="space-y-4">
      <Alert variant="info" title="Spectrum of Anti-PF4 Disorders">
        All anti-PF4 disorders share thrombocytopenia, high thrombosis frequency, and hypercoagulability
        (elevated D-dimer, low-to-low-normal fibrinogen). They differ in triggers, antibody reactivity
        (heparin-dependent vs. independent), time course (acute vs. chronic), and diagnostic assay profiles.
      </Alert>
      {DISORDER_ORDER.map((type) => (
        <DisorderCard key={type} type={type} />
      ))}
    </div>
  );
}

function AcuteTab() {
  const acute = DISORDER_ORDER.filter((d) => DISORDERS[d].timeCourse === 'acute');
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Acute anti-PF4 disorders typically present ≥5 days after a trigger.</p>
      {acute.map((type) => (
        <DisorderCard key={type} type={type} />
      ))}
    </div>
  );
}

function ChronicTab() {
  const chronic = DISORDER_ORDER.filter((d) => DISORDERS[d].timeCourse === 'chronic');
  return (
    <div className="space-y-4">
      <Alert variant="warning" title="Chronic Anti-PF4 Disorders">
        Chronic anti-PF4 disorders represent a fundamental change in understanding — these conditions
        are NOT transient. They persist for years and require ongoing treatment with anticoagulation
        plus Fc-receptor pathway inhibition (BTK inhibitors) and/or clone eradication.
      </Alert>
      {chronic.map((type) => (
        <DisorderCard key={type} type={type} />
      ))}
    </div>
  );
}

function TriggersTab() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Triggers for anti-PF4 disorders range from pharmacologic to infectious to clonal.</p>
      {TRIGGERS.map((trigger) => (
        <Card key={trigger.key}>
          <CardHeader>
            <CardTitle className="text-base">{trigger.label}</CardTitle>
            <p className="text-sm text-gray-500">{trigger.description}</p>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Examples</p>
                <ul className="list-disc list-inside text-xs text-gray-700 space-y-0.5">
                  {trigger.examples.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Associated Disorders</p>
                <div className="flex flex-wrap gap-1.5">
                  {trigger.associatedDisorders.map((d) => (
                    <span key={d} className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                      {DISORDERS[d].label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function DisordersPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Anti-PF4 Disorders</h1>
        <p className="mt-2 text-sm text-gray-600">
          The full spectrum of platelet-activating anti-PF4 disorders, from classic HIT to chronic MGTS.
        </p>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Disorders</TabsTrigger>
          <TabsTrigger value="acute">Acute</TabsTrigger>
          <TabsTrigger value="chronic">Chronic</TabsTrigger>
          <TabsTrigger value="triggers">Triggers</TabsTrigger>
        </TabsList>

        <TabsContent value="all"><AllDisordersTab /></TabsContent>
        <TabsContent value="acute"><AcuteTab /></TabsContent>
        <TabsContent value="chronic"><ChronicTab /></TabsContent>
        <TabsContent value="triggers"><TriggersTab /></TabsContent>
      </Tabs>
    </div>
  );
}