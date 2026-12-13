import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Shield, Crosshair, MapPin, Instagram, MessageSquare } from 'lucide-react';
import { submitEnlistment } from '../lib/api';

const ROLES = ['POINTMAN / CQB', 'RIFLEMAN', 'DESIGNATED MARKSMAN', 'SUPPORT / MEDIC', 'PEMULA (RENTAL GEAR)'];

export const EnlistmentSection: React.FC<{ homebaseText?: string }> = ({
  homebaseText = 'Homebase: Kemang & Sentul',
}) => {
  const [callsign, setCallsign] = useState('');
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState('Jakarta / Jabodetabek');
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [hasGear, setHasGear] = useState<'OWN' | 'RENTAL'>('OWN');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savedToDb, setSavedToDb] = useState(false);
  const [badgeCode, setBadgeCode] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!callsign.trim() || !whatsapp.trim()) return;
    setSubmitting(true);
    try {
      const res = await submitEnlistment({
        callsign: callsign.trim(),
        fullName: fullName.trim() || callsign.trim(),
        whatsapp: whatsapp.trim(),
        city,
        role: selectedRole,
        gearStatus: hasGear,
      });
      setSavedToDb(true);
      setBadgeCode(res.member.badgeCode || '');
      setSubmitted(true);
    } catch {
      // Fallback to local demo preview if backend isn't running
      setSavedToDb(false);
      setBadgeCode('DEMO-PASS');
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enlist" className="relative py-24 bg-[#0B0D11] border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Callout & Live Operator ID Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="font-mono text-xs tracking-[0.25em] text-amber-400 mb-2">
                SEC-06 // ENLISTMENT TERMINAL
              </div>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase tracking-tight">
                GABUNG <span className="text-amber-400">VANGUARD OPS</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Belum punya unit sendiri? Tidak masalah. Tersedia unit sewa lengkap (AEG + Mask +
                Vest) dan sesi coaching wajib untuk rekrutan baru setiap hari Sabtu.
              </p>
            </div>

            {/* Live Tactical Callsign Card Preview */}
            <div className="p-5 bg-[#08090B] border border-amber-500/35 clip-tactical relative overflow-hidden">
              <div className="absolute top-0 right-0 px-3 py-1 bg-amber-500 text-zinc-950 font-mono text-[10px] font-bold tracking-widest">
                ID PREVIEW
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 flex items-center justify-center bg-amber-500/10 border border-amber-500/40">
                  <Crosshair className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-zinc-500 tracking-widest">
                    VANGUARD RECRUIT PASS
                  </div>
                  <div className="font-display font-bold text-2xl text-white tracking-wider">
                    {callsign.trim() ? callsign.toUpperCase() : 'CALON OPERATOR'}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono text-[11px] pt-3 border-t border-zinc-800">
                <div>
                  <span className="text-zinc-500 block text-[10px]">DIVISI ROLE</span>
                  <span className="text-amber-400">{selectedRole}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">STATUS GEAR</span>
                  <span className="text-zinc-200">
                    {hasGear === 'OWN' ? 'PRIBADI (CHRONO READY)' : 'PAKET RENTAL PEMULA'}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">SEKTOR</span>
                  <span className="text-zinc-200">{city}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">CLEARANCE</span>
                  <span className="text-emerald-400">
                    {submitted ? 'TERDAFTAR' : 'MENUNGGU DATA'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 font-mono text-xs text-zinc-400 pt-2">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400" />
                {homebaseText}
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-amber-400" />
                Usia Min. 18 Tahun
              </span>
            </div>
          </div>

          {/* Right Form Terminal */}
          <div className="lg:col-span-7 bg-[#101318] border border-zinc-800 p-6 sm:p-8 clip-tactical">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <div className="font-mono text-xs tracking-[0.25em] text-emerald-400">
                  {savedToDb
                    ? `POSTGRESQL LOGGED // ID ${badgeCode}`
                    : 'TRANSMISSION RECEIVED // DEMO PREVIEW'}
                </div>
                <h3 className="font-display font-bold text-3xl text-white">
                  SELAMAT DATANG, {callsign.toUpperCase()}!
                </h3>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Data rekrutmen untuk sektor <strong>{city}</strong> ({selectedRole}) telah{' '}
                  {savedToDb ? 'tersimpan di database PostgreSQL' : 'tercatat'}. Koordinator skuad
                  akan menghubungi nomor <strong>{whatsapp}</strong> untuk briefing skirmish terdekat.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setCallsign('');
                    setFullName('');
                    setWhatsapp('');
                  }}
                  className="mt-4 px-5 py-2.5 border border-zinc-700 hover:border-amber-500 font-mono text-xs tracking-wider text-zinc-200 cursor-pointer"
                >
                  DAFTARKAN OPERATOR LAIN
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <span className="font-mono text-xs tracking-[0.2em] text-amber-400">
                    FORMULIR PENDAFTARAN TRIAL SKIRMISH
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">CLEARANCE LVL-1</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] tracking-wider text-zinc-400 mb-1.5">
                      CALLSIGN *
                    </label>
                    <input
                      type="text"
                      required
                      value={callsign}
                      onChange={(e) => setCallsign(e.target.value)}
                      placeholder="SPECTER-09"
                      className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-amber-500 outline-none text-sm text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] tracking-wider text-zinc-400 mb-1.5">
                      NAMA LENGKAP
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nama asli"
                      className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-amber-500 outline-none text-sm text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] tracking-wider text-zinc-400 mb-1.5">
                      NOMOR WHATSAPP *
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="0812-XXXX-XXXX"
                      className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-amber-500 outline-none text-sm text-white font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[11px] tracking-wider text-zinc-400 mb-1.5">
                      DOMISILI SEKTOR
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-800 focus:border-amber-500 outline-none text-sm text-white font-mono"
                    >
                      <option>Jakarta / Jabodetabek</option>
                      <option>Bandung / Lembang</option>
                      <option>Surabaya / Jawa Timur</option>
                      <option>Yogyakarta / Jawa Tengah</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] tracking-wider text-zinc-400 mb-1.5">
                      KEPEMILIKAN UNIT AIRSOFT
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setHasGear('OWN')}
                        className={`py-2.5 font-mono text-xs border cursor-pointer ${
                          hasGear === 'OWN'
                            ? 'bg-amber-500/15 border-amber-500 text-amber-400'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        PUNYA UNIT
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasGear('RENTAL')}
                        className={`py-2.5 font-mono text-xs border cursor-pointer ${
                          hasGear === 'RENTAL'
                            ? 'bg-amber-500/15 border-amber-500 text-amber-400'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        SEWA / PEMULA
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] tracking-wider text-zinc-400 mb-2">
                    PILIH MINAT ROLE TAKTIS
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ROLES.map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setSelectedRole(role)}
                        className={`px-3 py-1.5 font-mono text-[11px] border transition-colors cursor-pointer ${
                          selectedRole === role
                            ? 'bg-amber-500 text-zinc-950 border-amber-500 font-bold'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-950 font-display font-bold text-base tracking-[0.18em] clip-tactical transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_24px_rgba(245,158,11,0.25)]"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'MENGIRIM DATA...' : 'KIRIM PENDAFTARAN OPERATOR'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-zinc-900 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
        <div>
          © 2026 VANGUARD TACTICAL OPS INDONESIA // REPLIKA OLAHRAGA AIRSOFTGUN NON-LETHAL
        </div>
        <div className="flex items-center gap-5">
          <a href="#arsenal" className="hover:text-amber-400 flex items-center gap-1.5">
            <Instagram className="w-3.5 h-3.5" /> @VANGUARD.OPS.ID
          </a>
          <a href="#enlist" className="hover:text-amber-400 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" /> DISCORD SQUAD
          </a>
        </div>
      </footer>
    </section>
  );
};
