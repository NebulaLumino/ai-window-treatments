'use client';

import { useState } from 'react';

const ACCENT = 'from-pink-500 to-pink-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';
const ACCENT_TEXT = 'text-pink-400';
const ACCENT_BORDER = 'border-pink-500/30';
const ACCENT_BG = 'bg-pink-500/10';

interface FormState {
  windowType: string;
  roomStyle: string;
  privacy: string;
  light: string;
  budget: string;
}

export default function WindowTreatmentsPage() {
  const [form, setForm] = useState<FormState>({ windowType: '', roomStyle: '', privacy: '', light: '', budget: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are a professional interior designer specializing in window treatments. Generate window treatment recommendations based on:

**Window Type:** ${form.windowType || 'Not specified'}
**Room Style/Aesthetic:** ${form.roomStyle || 'Not specified'}
**Privacy Requirements:** ${form.privacy || 'Not specified'}
**Light Control Needs:** ${form.light || 'Not specified'}
**Budget Range:** ${form.budget || 'Not specified'}

Please provide:
1. Recommended treatment types (drapes, blinds, shades, shutters, etc.)
2. Fabric/material recommendations with specific suggestions
3. Color and pattern guidance
4. Hardware recommendations (rods, brackets, tracks)
5. Mounting style (inside vs. outside mount)
6. Motorized/smart treatment options
7. Layering suggestions (sheers + blackout, etc.)
8. Room-specific recommendations
9. Budget tiers (affordable, mid-range, luxury)
10. Installation tips and considerations

Format with clear markdown sections.`,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setOutput(data.result || 'No output generated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div className={`min-h-screen ${BG} text-gray-100`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-block p-3 rounded-2xl ${ACCENT_BG} border ${ACCENT_BORDER} mb-4`}>
            <svg className={`w-10 h-10 ${ACCENT_TEXT}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Window Treatment Designer</h1>
          <p className="text-gray-400 text-sm">Curtains, blinds, shades & hardware recommendations</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER} space-y-4`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider`}>Window Details</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Window Type</label>
              <select value={form.windowType} onChange={update('windowType')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-pink-500/60">
                <option value="">Select window type...</option>
                {['Standard Rectangular', 'Bay Window', 'Bow Window', 'Sliding Glass Door', 'French Doors', 'Picture Window', 'Arch/Triangle', 'Skylight', 'Floor-to-Ceiling'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Room Style/Aesthetic</label>
              <select value={form.roomStyle} onChange={update('roomStyle')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-pink-500/60">
                <option value="">Select style...</option>
                {['Modern/Minimalist', 'Traditional', 'Scandinavian', 'Bohemian', 'Industrial', 'Coastal', 'Farmhouse', 'Mid-Century Modern', 'Luxury/Formal'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Privacy Requirements</label>
              <select value={form.privacy} onChange={update('privacy')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-pink-500/60">
                <option value="">Select privacy level...</option>
                {['High Privacy Needed (bathroom, bedroom)', 'Moderate Privacy (street-facing)', 'Low Privacy (interior/rural view)', 'No Privacy Concern'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Light Control Needs</label>
              <select value={form.light} onChange={update('light')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-pink-500/60">
                <option value="">Select light control...</option>
                {['Blackout (full light block)', 'Light Filtering (soft diffuse)', 'Sheer/Light only (no privacy)', 'Adjustable/Room Darkening', 'UV Protection (furniture preservation)'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Budget Per Window</label>
              <select value={form.budget} onChange={update('budget')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-pink-500/60">
                <option value="">Select budget...</option>
                {['Budget ($50-150)', 'Moderate ($150-400)', 'Mid-Range ($400-800)', 'Premium ($800-1,500)', 'Luxury ($1,500+)'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : `bg-gradient-to-r ${ACCENT} text-white hover:opacity-90 shadow-lg`}`}>
            {loading ? 'Designing Treatments...' : 'Generate Window Treatments'}
          </button>

          {error && <div className="rounded-lg p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {output && (
            <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
              <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
