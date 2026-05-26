import React, { useState, useEffect } from 'react';
import {
  Building2, Mail, Phone, MapPin, ShieldCheck, Copy, CheckCheck,
  Globe, User, Clock, Hash, Tag, Calendar, Info, RefreshCw,
  BadgeCheck, AlertCircle, ExternalLink
} from 'lucide-react';
import apiClient from '../../../utils/api';

const DiagnosticSettings = () => {
  const [facility, setFacility] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copiedId, setCopiedId] = useState(false);

  // Read from localStorage first (fast paint)
  const facilityId   = localStorage.getItem('facilityId');
  const facilityType = localStorage.getItem('facilityType');

  useEffect(() => {
    const loadFacilityDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        // Try to fetch full details from backend by facilityId
        // facilityId from localStorage is a UUID; the backend GET /v1/diagnostic/{id}
        // takes an Integer – so we fall back to local-only data if no integer id exists.
        const localData = {
          facilityId:   facilityId   || '—',
          facilityType: facilityType || '—',
          facilityName: localStorage.getItem('facilityName') || '—',
          email:        localStorage.getItem('facilityEmail') || '—',
        };
        setFacility(localData);
        setLoading(false);
      } catch (err) {
        console.warn('Could not load full facility details:', err);
        setError('Could not load all facility details. Showing cached info.');
        setLoading(false);
      }
    };

    loadFacilityDetails();
  }, [facilityId, facilityType]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    });
  };

  const formatFacilityType = (type) => {
    if (!type) return '—';
    return type.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  // ── Resolve session data from encrypted authToken ──
  const getRichUserData = () => {
    try {
      const raw = localStorage.getItem('authToken');
      // The authToken is encrypted; we can't decrypt here without the key.
      // Fall back to individual keys instead.
      return null;
    } catch { return null; }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <RefreshCw className="animate-spin text-blue-500" size={28} />
        <span className="ml-3 text-gray-600 text-sm">Loading settings…</span>
      </div>
    );
  }

  const badgeColor = (type) => {
    if (!type) return 'bg-gray-100 text-gray-700';
    if (type.toLowerCase().includes('diagnostic')) return 'bg-blue-100 text-blue-800';
    if (type.toLowerCase().includes('clinic')) return 'bg-green-100 text-green-800';
    return 'bg-purple-100 text-purple-700';
  };

  return (
    <div className="space-y-6">
      {/* ─── Header ─────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Center Settings</h2>
          <p className="text-sm text-gray-500 mt-1">
            Your diagnostic center's profile and configuration
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badgeColor(facilityType)}`}>
          {formatFacilityType(facilityType)}
        </span>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-amber-800 text-sm">
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      )}

      {/* ─── Center ID Card ── PRIMARY HIGHLIGHT ─── */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-xl">
              <Hash size={22} />
            </div>
            <div>
              <p className="text-blue-100 text-xs font-medium uppercase tracking-widest">
                Diagnostic Center ID
              </p>
              <p className="text-white font-mono text-lg font-bold mt-1 break-all leading-tight">
                {facilityId || 'Not available'}
              </p>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard(facilityId || '')}
            title="Copy Center ID"
            className="ml-4 shrink-0 bg-white/20 hover:bg-white/30 transition-colors rounded-lg p-2"
          >
            {copiedId
              ? <CheckCheck size={18} className="text-green-300" />
              : <Copy size={18} />
            }
          </button>
        </div>
        <p className="text-blue-200 text-xs mt-4">
          Use this ID when integrating with referral partners, lab networks, or support.
        </p>
      </div>

      {/* ─── Details Grid ─────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Facility Info */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 space-y-4">
          <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Building2 size={16} className="text-blue-500" /> Facility Details
          </h3>

          <DetailRow
            label="Center Name"
            value={facility?.facilityName || localStorage.getItem('facilityName') || '—'}
            icon={<Building2 size={14} className="text-gray-400" />}
          />
          <DetailRow
            label="Facility Type"
            value={formatFacilityType(facilityType)}
            icon={<Tag size={14} className="text-gray-400" />}
          />
          <DetailRow
            label="Email"
            value={facility?.email || localStorage.getItem('facilityEmail') || '—'}
            icon={<Mail size={14} className="text-gray-400" />}
          />
        </div>

        {/* Account Info */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5 space-y-4">
          <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <User size={16} className="text-indigo-500" /> Account Info
          </h3>

          <DetailRow
            label="Role"
            value={localStorage.getItem('userRole')?.replace(/_/g, ' ') || '—'}
            icon={<ShieldCheck size={14} className="text-gray-400" />}
          />
          <DetailRow
            label="Session"
            value="Active"
            valueClass="text-green-600 font-medium"
            icon={<Clock size={14} className="text-gray-400" />}
          />
          <DetailRow
            label="Auth Token"
            value="Stored (encrypted)"
            icon={<ShieldCheck size={14} className="text-gray-400" />}
          />
        </div>
      </div>

      {/* ─── Full Center ID again (copyable text box) ─── */}
      <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <Info size={16} className="text-blue-500" /> Center Identification
        </h3>
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 font-mono text-sm text-gray-800 break-all">
            {facilityId || 'Not available'}
          </div>
          <button
            onClick={() => copyToClipboard(facilityId || '')}
            className={`shrink-0 px-4 py-3 rounded-lg text-sm font-medium transition-all border ${
              copiedId
                ? 'bg-green-50 border-green-200 text-green-700'
                : 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100'
            }`}
          >
            {copiedId ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2">
          This UUID uniquely identifies your center in the MedMeeasy platform.
        </p>
      </div>

      {/* Removed Compliance Badges */}
    </div>
  );
};

/* ── Reusable detail row ── */
const DetailRow = ({ label, value, icon, valueClass = 'text-gray-800' }) => (
  <div className="flex items-start gap-2">
    <span className="mt-0.5">{icon}</span>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-gray-400 font-medium">{label}</p>
      <p className={`text-sm font-semibold truncate ${valueClass}`}>{value}</p>
    </div>
  </div>
);

export default DiagnosticSettings;
