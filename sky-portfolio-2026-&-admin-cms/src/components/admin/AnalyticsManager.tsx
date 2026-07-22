import React, { useState, useEffect } from 'react';
import { BarChart3, Globe, Smartphone, Monitor, Eye, Compass, TrendingUp, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.js';
import { Badge } from '../ui/Badge.js';
import { Analytics3DIcon } from './Analytics3DIcon.js';
import { AnalyticsData } from '../../types/portfolio.js';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const AnalyticsManager: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/analytics', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !data) {
    return <div className="text-center py-12 text-yellow-400 font-mono text-xs">Memuat analisis statistik pengunjung...</div>;
  }

  return (
    <div className="space-y-6 font-sans">
      {/* Black & Yellow Banner with 3D Animated Analytics Icon */}
      <div className="p-6 rounded-3xl bg-[#09090b] border border-yellow-500/30 shadow-[0_0_40px_rgba(250,204,21,0.12)] flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 font-mono text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Black & Yellow Analytics Matrix</span>
          </div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            Analitik & Statistik Pengunjung 2026
          </h2>
          <p className="text-xs text-yellow-200/70 max-w-xl">
            Pantau traffic unik, tayangan halaman, lokasi asal pengunjung, dan perangkat dengan skema warna Black & Yellow. Arahkan kursor ke ikon 3D di sebelah kanan untuk melihat animasi interaktif Three.js.
          </p>
        </div>

        {/* 3D Animated Analytics Icon */}
        <div className="shrink-0 z-10 flex flex-col items-center">
          <Analytics3DIcon size={120} label="Interactive 3D Analytics" />
        </div>
      </div>

      {/* Top Metrics Cards (Black & Yellow Palette) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border border-yellow-500/30 bg-[#09090b] text-white hover:border-yellow-400 transition-colors">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-mono font-bold text-yellow-500/80 uppercase">Total Pengunjung</p>
              <p className="text-2xl font-black text-yellow-300 font-mono">{data.totalVisitors.toLocaleString()}</p>
              <p className="text-[10px] font-bold text-emerald-400 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" /> +24.8% bulan ini
              </p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-yellow-500/30 bg-[#09090b] text-white hover:border-yellow-400 transition-colors">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-mono font-bold text-yellow-500/80 uppercase">Tayangan Halaman (Views)</p>
              <p className="text-2xl font-black text-yellow-300 font-mono">{data.pageViews.toLocaleString()}</p>
              <p className="text-[10px] font-bold text-yellow-400 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" /> 3.0x views per visitor
              </p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-yellow-500/30 bg-[#09090b] text-white hover:border-yellow-400 transition-colors">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-mono font-bold text-yellow-500/80 uppercase">Lokasi Pengunjung</p>
              <p className="text-2xl font-black text-yellow-300 font-mono">{data.countries.length} Negara</p>
              <p className="text-[10px] font-semibold text-yellow-200/70 mt-1">
                Utama: {data.countries[0]?.flag} {data.countries[0]?.country}
              </p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-yellow-500/30 bg-[#09090b] text-white hover:border-yellow-400 transition-colors">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-mono font-bold text-yellow-500/80 uppercase">Traffic Perangkat</p>
              <p className="text-2xl font-black text-yellow-300 font-mono">{data.devices[0]?.percentage}% Desktop</p>
              <p className="text-[10px] font-semibold text-yellow-200/70 mt-1">
                {data.devices[1]?.percentage}% Mobile Smartphone
              </p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 flex items-center justify-center">
              <Monitor className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Monthly Traffic Chart (Black and Yellow Theme) */}
      <Card className="border border-yellow-500/30 bg-[#09090b] text-white">
        <CardHeader>
          <CardTitle className="text-sm font-mono font-bold text-yellow-400 flex items-center justify-between">
            <span>Grafik Pertumbuhan Traffic Bulanan</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-300 border border-yellow-500/30">
              Black & Yellow Recharts
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.monthlyStats}>
                <defs>
                  <linearGradient id="yellowVisitorsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#facc15" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#facc15" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#eab308" fontSize={11} tickLine={false} />
                <YAxis stroke="#eab308" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#09090b',
                    borderColor: '#facc15',
                    borderRadius: '12px',
                    color: '#fef08a',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="visitors" stroke="#facc15" strokeWidth={3} fillOpacity={1} fill="url(#yellowVisitorsGrad)" name="Visitors" />
                <Area type="monotone" dataKey="pageViews" stroke="#fde047" strokeWidth={1.5} fillOpacity={0.1} name="Page Views" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Grid for Top Pages, Devices, Countries & Referrers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Pages */}
        <Card className="border border-yellow-500/30 bg-[#09090b] text-white">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-yellow-400">
              <Eye className="w-4 h-4 text-yellow-400" /> Halaman Populer
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-yellow-500/20">
              {data.topPages.map((page) => (
                <div key={page.path} className="px-4 py-3 flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-yellow-200">{page.path}</span>
                  <span className="font-mono font-black text-yellow-400">{page.views.toLocaleString()} views</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Countries Origin */}
        <Card className="border border-yellow-500/30 bg-[#09090b] text-white">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-yellow-400">
              <Globe className="w-4 h-4 text-yellow-400" /> Negara Pengunjung
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-yellow-500/20">
              {data.countries.map((c) => (
                <div key={c.country} className="px-4 py-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-yellow-100 flex items-center gap-2">
                    <span className="text-base">{c.flag}</span> {c.country}
                  </span>
                  <span className="font-mono font-bold text-yellow-400">{c.visitors} pengakses</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Referrers */}
        <Card className="border border-yellow-500/30 bg-[#09090b] text-white">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-yellow-400">
              <Compass className="w-4 h-4 text-yellow-400" /> Sumber Rujukan Traffic (Referrers)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-yellow-500/20">
              {data.referrers.map((r) => (
                <div key={r.source} className="px-4 py-3 flex items-center justify-between text-xs">
                  <span className="font-medium text-yellow-200">{r.source}</span>
                  <span className="font-mono font-bold text-yellow-400">{r.count} rujukan</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Browsers & Devices */}
        <Card className="border border-yellow-500/30 bg-[#09090b] text-white">
          <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-yellow-400">
              <Monitor className="w-4 h-4 text-yellow-400" /> Peramban & Browser
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.browsers.map((b) => (
              <div key={b.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-yellow-200">{b.name}</span>
                  <span className="font-mono font-bold text-yellow-400">{b.percentage}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#18181b] rounded-full overflow-hidden border border-yellow-500/20">
                  <div className="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]" style={{ width: `${b.percentage}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

