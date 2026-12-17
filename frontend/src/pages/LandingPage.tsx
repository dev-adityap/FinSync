import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowRight, CheckCircle, Upload, Columns, Settings2, Play, Search, FileDown,
  Database, Shield, FileText, BarChart3, Copy, AlertTriangle, Zap, Menu, X,
  ChevronDown, ChevronUp, ArrowUpRight, Layers, GitCompare, Globe
} from 'lucide-react';

const features = [
  { icon: Columns, title: 'Smart Data Mapping', desc: 'Automatically suggest column mappings between source and destination datasets with different naming conventions.' },
  { icon: GitCompare, title: 'Financial Reconciliation', desc: 'Compare financial values with configurable tolerance. Detect mismatches down to the cent.' },
  { icon: Search, title: 'Missing Record Detection', desc: 'Identify records present in source but absent from destination — catch data loss before it matters.' },
  { icon: Copy, title: 'Duplicate Detection', desc: 'Flag duplicate identifiers in both datasets independently. Prevent silent data corruption.' },
  { icon: Shield, title: 'Migration Validation', desc: 'Validate data types, required fields, emails, and dates. Ensure data integrity after migration.' },
  { icon: FileDown, title: 'Exportable Reports', desc: 'Generate detailed CSV reports for mismatches, missing records, duplicates, and complete reconciliation results.' },
];

const steps = [
  { num: 1, title: 'Upload Your Data', desc: 'Drag and drop source and destination CSV files', icon: Upload },
  { num: 2, title: 'Map Your Fields', desc: 'Match columns between datasets with auto-suggestions', icon: Columns },
  { num: 3, title: 'Configure Validation', desc: 'Set tolerance, comparison rules, and detection options', icon: Settings2 },
  { num: 4, title: 'Run Reconciliation', desc: 'Execute real comparison engine on your data', icon: Play },
  { num: 5, title: 'Review Discrepancies', desc: 'Inspect every mismatch with field-level detail', icon: Search },
  { num: 6, title: 'Export Results', desc: 'Download comprehensive reconciliation reports', icon: FileDown },
];

const useCases = [
  { icon: Database, title: 'ERP Migration', desc: 'Validate legacy to modern ERP data transfers' },
  { icon: BarChart3, title: 'Accounting Migration', desc: 'Reconcile financial records across accounting systems' },
  { icon: Globe, title: 'Customer Data Migration', desc: 'Ensure customer records survive platform changes' },
  { icon: GitCompare, title: 'Financial Reconciliation', desc: 'Compare transaction records between systems' },
  { icon: Layers, title: 'SaaS Integration', desc: 'Validate data synchronization between SaaS platforms' },
  { icon: Zap, title: 'Database Sync', desc: 'Verify operational database synchronization accuracy' },
];

const faqs = [
  { q: 'What is FinSync?', a: 'FinSync is a data integration and migration validation platform. It compares datasets from two systems, identifies discrepancies, missing records, duplicates, and data quality issues to help ensure accurate data migration.' },
  { q: 'Which file formats are supported?', a: 'FinSync currently supports CSV files. The parser handles various delimiters (comma, tab, semicolon, pipe), BOM characters, and common encoding formats.' },
  { q: 'How does reconciliation work?', a: 'You upload source and destination CSV files, map corresponding columns, select a unique identifier, and configure validation rules. The engine then matches records by identifier and compares mapped fields, detecting mismatches, missing records, unexpected records, duplicates, and invalid data.' },
  { q: 'Can source and destination columns have different names?', a: 'Yes. The column mapping step lets you match any source column to any destination column. Auto-suggestions help by detecting similar names like "ID" and "customer_id".' },
  { q: 'Does FinSync detect missing records?', a: 'Yes. Records present in the source but absent from the destination are flagged as MISSING_IN_DESTINATION. Records in the destination but not in the source are flagged as UNEXPECTED_IN_DESTINATION.' },
  { q: 'Can I export reconciliation results?', a: 'Yes. You can download complete reports, mismatch reports, missing records, duplicate records, invalid records, and summary reports as CSV files.' },
  { q: 'Where is uploaded data stored?', a: 'Uploaded CSV files are processed temporarily on the server and deleted immediately after reconciliation. Results and workspace data are stored locally in your browser using IndexedDB. No data is permanently stored on the server.' },
  { q: 'Does FinSync require an account?', a: 'No. FinSync operates in a local-first anonymous workspace mode. You can use all features without creating an account. Login and registration pages exist as placeholders for future authentication support.' },
];

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel !rounded-none border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#638BFF] to-[#9B8CFF] flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-lg font-semibold">FinSync</span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)] transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)] transition-colors">How It Works</a>
              <a href="#use-cases" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)] transition-colors">Use Cases</a>
              <a href="#faq" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)] transition-colors">FAQ</a>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <Link to="/login" className="glass-btn text-sm">Sign In</Link>
              <Link to="/app" className="glass-btn glass-btn-primary text-sm">Get Started <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-[var(--color-secondary-text)]" aria-label="Menu">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-white/[0.06] space-y-3">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-[var(--color-secondary-text)]">Features</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-[var(--color-secondary-text)]">How It Works</a>
              <a href="#use-cases" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm text-[var(--color-secondary-text)]">Use Cases</a>
              <div className="flex gap-3 pt-2">
                <Link to="/login" className="glass-btn text-sm flex-1 text-center">Sign In</Link>
                <Link to="/app" className="glass-btn glass-btn-primary text-sm flex-1 text-center">Get Started</Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#638BFF]/10 border border-[#638BFF]/20 text-[#638BFF] text-xs font-medium mb-8">
            <Zap className="w-3.5 h-3.5" /> Intelligent Data Integration & Migration Validator
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Your Data Migration.{' '}
            <span className="bg-gradient-to-r from-[#638BFF] via-[#9B8CFF] to-[#73DDF5] bg-clip-text text-transparent">Verified.</span>
          </h1>
          <p className="text-lg sm:text-xl text-[var(--color-secondary-text)] max-w-3xl mx-auto mb-10 leading-relaxed">
            Compare, validate, and reconcile data between systems with confidence. Find discrepancies, catch missing records, and ensure every migration tells the right story.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Link to="/app/reconcile/new" className="glass-btn glass-btn-primary text-base px-8 py-3">
              Start Reconciliation <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/app" className="glass-btn text-base px-8 py-3">
              Explore Demo <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-xs text-[var(--color-muted-text)]">Every Record. Every Field. Every Detail. In Sync.</p>

          {/* Product Preview */}
          <div className="mt-16 max-w-5xl mx-auto glass-panel p-6 sm:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Records Processed', value: '12,847', color: '#638BFF' },
                { label: 'Matched', value: '12,203', color: '#6EDBA4' },
                { label: 'Discrepancies', value: '428', color: '#FF7E86' },
                { label: 'Match Rate', value: '94.9%', color: '#73DDF5' },
              ].map((s) => (
                <div key={s.label} className="glass-card p-4 text-center">
                  <p className="text-xs text-[var(--color-muted-text)] mb-1">{s.label}</p>
                  <p className="text-xl font-bold tabular-nums" style={{ color: s.color }}>{s.value}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-4">
                <p className="text-xs text-[var(--color-muted-text)] mb-3">Validation Status</p>
                <div className="space-y-2">
                  {[
                    { label: 'Matched', pct: 95, color: '#6EDBA4' },
                    { label: 'Mismatched', pct: 3, color: '#FF7E86' },
                    { label: 'Missing', pct: 1.5, color: '#FFC477' },
                    { label: 'Unexpected', pct: 0.5, color: '#9B8CFF' },
                  ].map((b) => (
                    <div key={b.label} className="flex items-center gap-3">
                      <span className="text-xs text-[var(--color-secondary-text)] w-20">{b.label}</span>
                      <div className="flex-1 h-2 rounded-full bg-white/[0.05]">
                        <div className="h-full rounded-full" style={{ width: `${b.pct}%`, background: b.color }} />
                      </div>
                      <span className="text-xs tabular-nums text-[var(--color-muted-text)] w-10 text-right">{b.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-card p-4">
                <p className="text-xs text-[var(--color-muted-text)] mb-3">Recent Activity</p>
                <div className="space-y-2.5">
                  {[
                    { text: 'Migration validation completed', time: '2m ago', color: '#6EDBA4' },
                    { text: 'Amount mismatch detected — ID 103', time: '2m ago', color: '#FF7E86' },
                    { text: 'Missing record flagged — ID 104', time: '2m ago', color: '#FFC477' },
                    { text: 'Report exported successfully', time: '3m ago', color: '#638BFF' },
                  ].map((a, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: a.color }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[var(--color-primary-text)] truncate">{a.text}</p>
                        <p className="text-[10px] text-[var(--color-muted-text)]">{a.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">Built for Data Accuracy</h2>
            <p className="text-[var(--color-secondary-text)] max-w-2xl mx-auto">Every feature is designed to give you confidence in your data migration outcomes.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: CheckCircle, title: 'Accurate Comparison', desc: 'Field-by-field comparison with configurable rules for text, numbers, dates, and emails.' },
              { icon: AlertTriangle, title: 'Discrepancy Detection', desc: 'Identify exact differences with original and destination values, numerical differences included.' },
              { icon: Shield, title: 'Automated Validation', desc: 'Validate required fields, data types, duplicates, and missing records automatically.' },
              { icon: FileText, title: 'Transparent Reports', desc: 'Download detailed CSV reports showing every issue found, with full audit trail.' },
            ].map((b) => (
              <div key={b.title} className="glass-card p-6 text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#638BFF]/10 flex items-center justify-center mx-auto mb-4">
                  <b.icon className="w-6 h-6 text-[#638BFF]" />
                </div>
                <h3 className="font-semibold mb-2">{b.title}</h3>
                <p className="text-sm text-[var(--color-secondary-text)]">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
            <p className="text-[var(--color-secondary-text)] max-w-2xl mx-auto">Everything you need for comprehensive data migration validation.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="glass-card p-6 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#638BFF]/15 to-[#9B8CFF]/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="w-5 h-5 text-[#638BFF]" />
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-[var(--color-secondary-text)] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-[var(--color-secondary-text)]">Six simple steps from upload to insight.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#638BFF] to-[#9B8CFF] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {s.num}
                  </div>
                  <s.icon className="w-5 h-5 text-[#638BFF]" />
                </div>
                <h3 className="font-semibold mb-1">{s.title}</h3>
                <p className="text-sm text-[var(--color-secondary-text)]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">Use Cases</h2>
            <p className="text-[var(--color-secondary-text)]">FinSync adapts to your data validation needs.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((uc) => (
              <div key={uc.title} className="glass-card p-6">
                <uc.icon className="w-8 h-8 text-[#9B8CFF] mb-4" />
                <h3 className="font-semibold mb-2">{uc.title}</h3>
                <p className="text-sm text-[var(--color-secondary-text)]">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="font-medium pr-4">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="w-5 h-5 text-[var(--color-muted-text)] flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-[var(--color-muted-text)] flex-shrink-0" />}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-[var(--color-secondary-text)] leading-relaxed border-t border-white/[0.04] pt-4">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center glass-panel p-12 sm:p-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Make Every Migration Count.</h2>
          <p className="text-[var(--color-secondary-text)] mb-8 max-w-xl mx-auto">Start validating your data migrations today. No account required.</p>
          <Link to="/app/reconcile/new" className="glass-btn glass-btn-primary text-base px-8 py-3">
            Start Your First Reconciliation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#638BFF] to-[#9B8CFF] flex items-center justify-center">
                <span className="text-white font-bold text-xs">F</span>
              </div>
              <span className="font-semibold">FinSync</span>
            </div>
            <p className="text-sm text-[var(--color-secondary-text)] leading-relaxed">Intelligent Data Integration & Migration Validator.</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]">Features</a></li>
              <li><a href="#how-it-works" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]">How It Works</a></li>
              <li><a href="#use-cases" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]">Use Cases</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Application</h4>
            <ul className="space-y-2">
              <li><Link to="/app" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]">Dashboard</Link></li>
              <li><Link to="/app/reconcile/new" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]">New Reconciliation</Link></li>
              <li><Link to="/app/projects" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]">Projects</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/privacy" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-sm text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/[0.06] text-center text-sm text-[var(--color-muted-text)]">
          © {new Date().getFullYear()} FinSync. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
