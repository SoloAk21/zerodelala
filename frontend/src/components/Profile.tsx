import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { mockProperties, Property } from '../data/mockProperties';
import {
  User,
  ShieldCheck,
  Globe,
  Bell,
  Lock,
  FileText,
  Bookmark,
  CheckCircle2,
  Edit2,
  Trash2,
  Eye,
  ChevronRight,
  ExternalLink,
  Smartphone,
  Send,
  HelpCircle,
  Moon,
  Sun,
  Sparkles,
  Zap,
  X
} from 'lucide-react';

export default function Profile() {
  const { language, setLanguage, t } = useLanguage();
  const { darkMode, toggleDarkMode } = useTheme();
  const { savedIds } = useSavedProperties();

  const [activeTab, setActiveTab] = useState<'profile' | 'listings' | 'notifications' | 'privacy' | 'rules'>('profile');
  const [bumpProperty, setBumpProperty] = useState<Property | null>(null);
  const [bumpSuccessMsg, setBumpSuccessMsg] = useState<string>('');

  // Editable Profile State with dynamic Telegram WebApp capture
  const [userInfo, setUserInfo] = useState(() => {
    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    return {
      name: tgUser
        ? `${tgUser.first_name || ''} ${tgUser.last_name || ''}`.trim() || 'Abebe Tadesse'
        : 'Abebe Tadesse',
      phone: '0911234567',
      telegramHandle: tgUser?.username ? `@${tgUser.username}` : '@abebe_owner',
      isVerified: true,
      bio: 'Direct property owner specializing in Bole & Kazanchis condominiums.',
    };
  });

  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Notification toggles
  const [notifs, setNotifs] = useState({
    newListings: true,
    priceDrops: true,
    telegramDirect: true,
  });

  // User's own listings mock
  const userListings = mockProperties.slice(0, 2);

  const profileCompletion = 90; // 90% completion

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-28">
      {/* Profile Header Header Box */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 p-5 sm:p-6 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-blue-800 dark:bg-blue-600 text-white flex items-center justify-center font-bold text-xl shadow-2xs">
                {userInfo.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="absolute -bottom-1 -right-1 bg-white dark:bg-zinc-900 p-0.5 rounded-full">
                <CheckCircle2 className="w-5 h-5 text-blue-700 dark:text-blue-400 fill-blue-100 dark:fill-blue-950" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{userInfo.name}</h1>
                {userInfo.isVerified && (
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-blue-900 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-800">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                    Verified Owner
                  </span>
                )}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                Telegram: {userInfo.telegramHandle} • Phone: {userInfo.phone}
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsEditingProfile(!isEditingProfile)}
            className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1.5"
          >
            <Edit2 className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-400" />
            <span>{isEditingProfile ? 'Done Editing' : 'Edit Profile'}</span>
          </button>
        </div>

        {/* Profile Completion Bar */}
        <div className="space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex justify-between text-xs font-medium text-zinc-600 dark:text-zinc-400">
            <span>Profile Completion</span>
            <span className="text-blue-900 dark:text-blue-400 font-bold">{profileCompletion}%</span>
          </div>
          <div className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-blue-800 dark:bg-blue-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${profileCompletion}%` }}
            />
          </div>
        </div>

        {/* Activity Overview Metrics */}
        <div className="grid grid-cols-3 gap-3 pt-2 text-center">
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-200/80 dark:border-zinc-700/80">
            <div className="text-lg font-bold text-blue-900 dark:text-blue-400">{userListings.length}</div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">Active Listings</div>
          </div>
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-200/80 dark:border-zinc-700/80">
            <div className="text-lg font-bold text-blue-900 dark:text-blue-400">231</div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">Total Views</div>
          </div>
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-200/80 dark:border-zinc-700/80">
            <div className="text-lg font-bold text-blue-900 dark:text-blue-400">{savedIds.length}</div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">Saved Items</div>
          </div>
        </div>
      </div>

      {/* Edit Profile Form Drawer */}
      {isEditingProfile && (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 animate-fadeIn">
          <h3 className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
            Edit Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <label className="text-zinc-600 dark:text-zinc-400 font-medium">Full Name</label>
              <input
                type="text"
                value={userInfo.name}
                onChange={(e) => setUserInfo((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div className="space-y-1">
              <label className="text-zinc-600 dark:text-zinc-400 font-medium">Phone Number</label>
              <input
                type="text"
                value={userInfo.phone}
                onChange={(e) => setUserInfo((prev) => ({ ...prev, phone: e.target.value }))}
                className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="text-zinc-600 dark:text-zinc-400 font-medium">Short Bio / Description</label>
              <textarea
                rows={2}
                value={userInfo.bio}
                onChange={(e) => setUserInfo((prev) => ({ ...prev, bio: e.target.value }))}
                className="w-full p-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-700 resize-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Navigation Sub-Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide border-b border-zinc-200 dark:border-zinc-800">
        {[
          { id: 'profile', label: t('accountSettings'), icon: User },
          { id: 'listings', label: t('myListings'), icon: FileText },
          { id: 'notifications', label: t('notifications'), icon: Bell },
          { id: 'privacy', label: t('privacySecurity'), icon: Lock },
          { id: 'rules', label: t('supportRules'), icon: HelpCircle },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-all ${
                isActive
                  ? 'border-blue-800 dark:border-blue-500 text-blue-900 dark:text-blue-400 font-bold'
                  : 'border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Account Settings & Language */}
      {activeTab === 'profile' && (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-800">
          {/* Global Dark Mode Toggle Section */}
          <div className="p-4 flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                {darkMode ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
                <span>Appearance Theme</span>
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Switch between Light mode and Dark mode interface
              </div>
            </div>

            <button
              onClick={toggleDarkMode}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                darkMode ? 'bg-blue-600' : 'bg-zinc-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  darkMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Language Preference Selector */}
          <div className="p-4 flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{t('languagePref')}</div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Switch platform language (English / አማርኛ)</div>
            </div>

            <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl border border-zinc-200 dark:border-zinc-700">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  language === 'en' ? 'bg-blue-800 dark:bg-blue-600 text-white' : 'text-zinc-600 dark:text-zinc-300'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('am')}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  language === 'am' ? 'bg-blue-800 dark:bg-blue-600 text-white' : 'text-zinc-600 dark:text-zinc-300'
                }`}
              >
                አማርኛ
              </button>
            </div>
          </div>

          {/* Account Details Row */}
          <div className="p-4 space-y-2">
            <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Account Credentials</div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
              <div>Name: <span className="font-semibold text-zinc-900 dark:text-zinc-100">{userInfo.name}</span></div>
              <div>Phone: <span className="font-semibold text-zinc-900 dark:text-zinc-100">{userInfo.phone}</span></div>
              <div>Telegram Username: <span className="font-semibold text-zinc-900 dark:text-zinc-100">{userInfo.telegramHandle}</span></div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: My Listings */}
      {activeTab === 'listings' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">My Posted Properties</h3>
            <span className="text-xs text-blue-900 dark:text-blue-400 font-semibold">{userListings.length} Active</span>
          </div>

          <div className="space-y-3">
            {userListings.map((prop) => (
              <div
                key={prop.id}
                className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={prop.photos[0]}
                    alt={prop.title}
                    className="w-16 h-16 rounded-xl object-cover bg-zinc-100 dark:bg-zinc-800 shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded">
                      Active • Paid 100 ETB
                    </span>
                    <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mt-1">{prop.title}</h4>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{prop.location} • {Number(prop.price).toLocaleString()} ETB</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-0 border-zinc-100 dark:border-zinc-800">
                  <button
                    onClick={() => setBumpProperty(prop)}
                    className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-2xs transition-all"
                  >
                    <Zap className="w-3.5 h-3.5 fill-white" />
                    <span>Bump Ad (50 ETB)</span>
                  </button>
                  <button className="px-3 py-1.5 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    Edit Listing
                  </button>
                  <button className="px-3 py-1.5 bg-blue-800 dark:bg-blue-600 hover:bg-blue-900 dark:hover:bg-blue-700 text-white rounded-xl text-xs font-medium">
                    Mark Sold
                  </button>
                </div>
              </div>
            ))}
          </div>

          {bumpSuccessMsg && (
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-900 dark:text-emerald-300 font-semibold flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{bumpSuccessMsg}</span>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Notification Preferences */}
      {activeTab === 'notifications' && (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-800">
          <div className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">New Listing Matching Alerts</div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Notify when new properties in Bole or CMC are posted</div>
            </div>
            <input
              type="checkbox"
              checked={notifs.newListings}
              onChange={(e) => setNotifs((prev) => ({ ...prev, newListings: e.target.checked }))}
              className="w-4 h-4 accent-blue-800 dark:accent-blue-500 rounded cursor-pointer"
            />
          </div>

          <div className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Price Drop Alerts</div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Get alerts when saved property prices decrease</div>
            </div>
            <input
              type="checkbox"
              checked={notifs.priceDrops}
              onChange={(e) => setNotifs((prev) => ({ ...prev, priceDrops: e.target.checked }))}
              className="w-4 h-4 accent-blue-800 dark:accent-blue-500 rounded cursor-pointer"
            />
          </div>

          <div className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Telegram Bot Notifications</div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Receive instant push messages on @YourDelalaBot</div>
            </div>
            <input
              type="checkbox"
              checked={notifs.telegramDirect}
              onChange={(e) => setNotifs((prev) => ({ ...prev, telegramDirect: e.target.checked }))}
              className="w-4 h-4 accent-blue-800 dark:accent-blue-500 rounded cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* Tab 4: Privacy & Security */}
      {activeTab === 'privacy' && (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 p-5 space-y-4 text-xs">
          <h3 className="font-bold text-zinc-900 dark:text-zinc-100">Data Protection & Privacy Policy</h3>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Zero Delala respects user privacy and complies with data protection regulations. Your Telegram user ID and phone number are securely encrypted and never shared with third parties.
          </p>
          <div className="bg-blue-50 dark:bg-blue-950/60 p-3 rounded-xl border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-300 font-medium">
            ✓ 0% Middleman Guarantee: Your phone number is only visible to genuine seekers looking at your active listings.
          </div>
        </div>
      )}

      {/* Tab 5: Terms & Rules */}
      {activeTab === 'rules' && (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 p-5 space-y-3 text-xs">
          <h3 className="font-bold text-zinc-900 dark:text-zinc-100">Zero Delala Listing Rules</h3>
          <ul className="space-y-2 text-zinc-600 dark:text-zinc-400 list-disc pl-4 leading-relaxed">
            <li>No duplicate property listings allowed within 7 days.</li>
            <li>Listings must state the true asking price without hidden agent commission surcharges.</li>
            <li>All property photos must accurately represent the home and will be stamped with the official Zero Delala watermark.</li>
            <li>Violations will lead to listing removal and Telegram account bans.</li>
          </ul>
        </div>
      )}

      {/* Bump Ad Confirmation Modal */}
      {bumpProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Bump Listing to Top</h3>
              </div>
              <button
                onClick={() => setBumpProperty(null)}
                className="p-1 rounded-full text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-zinc-600 dark:text-zinc-300">
                Move <strong className="text-zinc-900 dark:text-zinc-100">{bumpProperty.title}</strong> back to the top of search results and feed with a <span className="text-amber-600 dark:text-amber-400 font-bold">Featured</span> badge.
              </p>
              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl space-y-1">
                <div className="font-bold text-amber-900 dark:text-amber-300">Bump Fee: 50 ETB</div>
                <div className="text-[11px] text-amber-800 dark:text-amber-400">
                  Instant Chapa payment or Telebirr processing.
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setBumpProperty(null)}
                className="flex-1 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  bumpProperty.is_featured = true;
                  setBumpSuccessMsg(`Successfully bumped "${bumpProperty.title}" to top of feed! (Featured Badge Activated)`);
                  setBumpProperty(null);
                  setTimeout(() => setBumpSuccessMsg(''), 5000);
                }}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-xs font-bold shadow-sm transition-all"
              >
                Pay 50 ETB & Bump
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
