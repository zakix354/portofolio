import React, { useState, useEffect } from 'react';
import { Code2, Plus, Trash2, Edit3, Save, Layers, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card.js';
import { Button } from '../ui/Button.js';
import { Input } from '../ui/Input.js';
import { SkillCategory } from '../../types/portfolio.js';

interface SkillsManagerProps {
  onShowToast: (message: string, type?: 'success' | 'error') => void;
}

export const SkillsManager: React.FC<SkillsManagerProps> = ({ onShowToast }) => {
  const [categories, setCategories] = useState<SkillCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // New Skill State
  const [selectedCatIndex, setSelectedCatIndex] = useState<number>(0);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<number>(85);
  const [newSkillDesc, setNewSkillDesc] = useState('');

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await fetch('/api/skills');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('sky_admin_token');
      const res = await fetch('/api/skills', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(categories),
      });

      if (res.ok) {
        onShowToast('Daftar keahlian & skills berhasil diperbarui!');
      } else {
        onShowToast('Gagal menyimpan keahlian.', 'error');
      }
    } catch (err) {
      onShowToast('Terjadi kendala jaringan.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName) {
      onShowToast('Nama skill wajib diisi!', 'error');
      return;
    }

    const updated = [...categories];
    if (!updated[selectedCatIndex]) return;

    updated[selectedCatIndex].skills.push({
      name: newSkillName,
      level: Math.min(Math.max(newSkillLevel, 1), 100),
      description: newSkillDesc || 'Spesialisasi pengembang',
    });

    setCategories(updated);
    setNewSkillName('');
    setNewSkillDesc('');
    onShowToast(`Skill "${newSkillName}" ditambahkan ke kategori!`);
  };

  const handleDeleteSkill = (catIdx: number, skillIdx: number) => {
    const updated = [...categories];
    const removedName = updated[catIdx].skills[skillIdx].name;
    updated[catIdx].skills.splice(skillIdx, 1);
    setCategories(updated);
    onShowToast(`Skill "${removedName}" telah dihapus.`);
  };

  const handleUpdateLevel = (catIdx: number, skillIdx: number, level: number) => {
    const updated = [...categories];
    updated[catIdx].skills[skillIdx].level = level;
    setCategories(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-sky-50 flex items-center gap-2">
            <Code2 className="w-6 h-6 text-sky-500" />
            Manajemen Skills & Technical Stack
          </h2>
          <p className="text-xs text-slate-500 dark:text-sky-300">
            Atur persentase keahlian, teknologi frontend, backend, database, mobile, dan cloud.
          </p>
        </div>

        <Button onClick={handleSaveAll} disabled={saving} className="text-xs">
          <Save className="w-4 h-4 mr-1.5" />
          {saving ? 'Menyimpan...' : 'Simpan Semua Perubahan'}
        </Button>
      </div>

      {/* Add Skill Form */}
      <Card className="border border-sky-200/80 dark:border-sky-500/20">
        <CardHeader>
          <CardTitle className="text-sm font-bold flex items-center gap-2">
            <Plus className="w-4 h-4 text-sky-500" />
            Tambah Keahlian Baru
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddSkill} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="text-[10px] font-bold text-slate-500 dark:text-sky-300 uppercase">Pilih Kategori</label>
              <select
                value={selectedCatIndex}
                onChange={(e) => setSelectedCatIndex(Number(e.target.value))}
                className="w-full mt-1 p-2 bg-slate-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 rounded-xl text-xs font-semibold text-slate-800 dark:text-sky-100"
              >
                {categories.map((cat, idx) => (
                  <option key={cat.name} value={idx}>
                    {cat.name} ({cat.category})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 dark:text-sky-300 uppercase">Nama Skill</label>
              <Input
                placeholder="e.g. Next.js 16 App Router"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                className="mt-1 text-xs"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 dark:text-sky-300 uppercase">
                Tingkat Keahlian ({newSkillLevel}%)
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                className="w-full mt-3 accent-sky-500 cursor-pointer"
              />
            </div>

            <div className="flex items-end">
              <Button type="submit" className="w-full text-xs">
                <Plus className="w-3.5 h-3.5 mr-1" /> Tambahkan
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Skills Categories Display */}
      {loading ? (
        <div className="text-center py-12 text-slate-400">Memuat data keahlian...</div>
      ) : (
        <div className="space-y-6">
          {categories.map((category, catIdx) => (
            <Card key={category.name} className="border border-sky-200/60 dark:border-sky-500/20">
              <CardHeader className="pb-2 border-b border-sky-100 dark:border-sky-900/40">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-sky-500" />
                    <CardTitle className="text-sm font-bold">{category.name}</CardTitle>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-900/60 text-sky-600 dark:text-sky-300">
                    {category.skills.length} Skills
                  </span>
                </div>
              </CardHeader>

              <CardContent className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.skills.map((skill, skillIdx) => (
                  <div
                    key={skill.name + skillIdx}
                    className="p-3 rounded-xl bg-sky-50/50 dark:bg-sky-950/30 border border-sky-100 dark:border-sky-900/30 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-sky-100">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-black text-sky-500">{skill.level}%</span>
                        <button
                          onClick={() => handleDeleteSkill(catIdx, skillIdx)}
                          className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer transition-colors"
                          title="Hapus Skill"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={skill.level}
                      onChange={(e) => handleUpdateLevel(catIdx, skillIdx, Number(e.target.value))}
                      className="w-full accent-sky-500 cursor-pointer h-1"
                    />

                    {skill.description && (
                      <p className="text-[10px] text-slate-500 dark:text-sky-400 italic truncate">
                        {skill.description}
                      </p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
