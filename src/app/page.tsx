import Link from 'next/link';
import { BookOpen, Layers, FlaskConical, Pill, ArrowRight, Droplets, AlertTriangle, Dna } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-red-700 to-red-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 sm:py-24">
          <div className="flex items-center gap-2 text-red-200 text-sm font-medium mb-4">
            <Droplets className="w-4 h-4" />
            <span>NEJM Review — Warkentin & Greinacher, 2026</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Platelet-Activating<br />Anti-PF4 Disorders
          </h1>
          <p className="text-xl text-red-100 mb-8 max-w-2xl">
            Interactive clinical reference covering the full spectrum of anti-PF4 disorders:
            HIT, autoimmune HIT, spontaneous HIT, VITT, and VITT-like monoclonal gammopathy
            of thrombotic significance (MGTS).
          </p>
          <Link
            href="/overview"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-colors text-lg"
          >
            Explore Overview
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 -mt-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/overview" className="block bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="font-bold text-gray-900 text-lg mb-2">Overview</h2>
            <p className="text-gray-600 text-sm">PF4 structure, immunopathogenesis, and the iceberg model.</p>
          </Link>

          <Link href="/disorders" className="block bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <Layers className="w-6 h-6 text-red-600" />
            </div>
            <h2 className="font-bold text-gray-900 text-lg mb-2">Disorders</h2>
            <p className="text-gray-600 text-sm">6 anti-PF4 disorders from classic HIT to chronic MGTS.</p>
          </Link>

          <Link href="/diagnosis" className="block bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <FlaskConical className="w-6 h-6 text-purple-600" />
            </div>
            <h2 className="font-bold text-gray-900 text-lg mb-2">Diagnosis</h2>
            <p className="text-gray-600 text-sm">Immunoassays, activation assays, and reactivity profiles.</p>
          </Link>

          <Link href="/treatment" className="block bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Pill className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="font-bold text-gray-900 text-lg mb-2">Treatment</h2>
            <p className="text-gray-600 text-sm">Anticoagulation, IVIG, plasma exchange, and BTK inhibitors.</p>
          </Link>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Key Concepts</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Prothrombotic, Not Bleeding</h3>
              <p className="text-gray-600 text-sm">Anti-PF4 disorders paradoxically cause thrombocytopenia WITH high thrombosis risk — not bleeding.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Dna className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Monoclonal Antibodies</h3>
              <p className="text-gray-600 text-sm">Despite non-neoplastic origin, both HIT and VITT feature pathogenic monoclonal anti-PF4 antibodies.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="font-bold text-gray-600 text-xs">Fcγ</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">FcγIIa Receptor Signaling</h3>
              <p className="text-gray-600 text-sm">All anti-PF4 disorders activate platelets through FcγIIa receptors — target for IVIG and BTK inhibitors.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="font-bold text-gray-600 text-xs">HIT≠VITT</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Different Antibody Profiles</h3>
              <p className="text-gray-600 text-sm">HIT antibodies need heparin; VITT antibodies bind PF4 directly. Different assays required for diagnosis.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <p className="text-sm text-gray-500">
            Based on: Warkentin TE, Greinacher A. Platelet-Activating Anti–Platelet Factor 4 Disorders.
            N Engl J Med. 2026. DOI: 10.1056/NEJMra2502459.
            This tool is for clinical education only and does not store patient data.
          </p>
        </div>
      </section>
    </div>
  );
}