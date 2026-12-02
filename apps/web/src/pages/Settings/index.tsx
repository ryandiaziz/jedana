import { useState } from 'react';
import { ApiKeyManager, McpInstructions, PreferencesManager, DataBackupSetting } from '../../features/settings';
import { useAuth } from '../../context';
import { Settings as SettingsIcon, RefreshCw, LogOut, Loader2 } from 'lucide-react';
import ThemeToggle from '../../components/common/ThemeToggle';
import { ConfirmModal } from '../../components/common/ConfirmModal';
import { db } from '../../db/db';
import { syncService } from '../../features/sync/services/SyncService';

export default function Settings() {
  const { user, isLoading, logout } = useAuth();
  const [showResetSyncModal, setShowResetSyncModal] = useState(false);
  const [isResettingSync, setIsResettingSync] = useState(false);
  const versionLabel = __GIT_SHA__
    ? `Jedana v${__APP_VERSION__} · ${__GIT_SHA__}`
    : `Jedana v${__APP_VERSION__}`;

  const handleLogout = () => {
    logout();
  };

  const handleResetSync = () => {
    setShowResetSyncModal(true);
  };

  const handleConfirmResetSync = async () => {
    setIsResettingSync(true);
    try {
      await Promise.all(db.tables.map(table => table.clear()));
      syncService.reset();
      window.location.reload();
    } catch (err) {
      console.error('Failed to reset sync:', err);
      setIsResettingSync(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16 text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col gap-6 md:gap-8 animate-in fade-in duration-500 pb-6">
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <SettingsIcon size={20} />
            </div>
            Settings
          </h1>
          <p className="text-muted-foreground text-xs sm:text-sm font-medium">Manage preferences, sync status, and developer API keys</p>
        </header>

        {/* Financial Preferences Section */}
        <section className="p-5 sm:p-6 bg-card border border-border/80 rounded-2xl shadow-xs">
          <PreferencesManager />
        </section>

        {/* Data & Backup */}
        <section className="p-5 sm:p-6 bg-card border border-border/80 rounded-2xl shadow-xs">
          <DataBackupSetting />
        </section>

        {/* Theme Toggle (mobile) */}
        <section className="p-5 sm:p-6 bg-card border border-border/80 rounded-2xl shadow-xs md:hidden">
          <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Appearance</h2>
          <ThemeToggle isSidebarOpen={true} />
        </section>

        <div className="px-5 py-8 bg-card border border-border/80 rounded-2xl text-center">
          <p className="text-sm text-muted-foreground">
            Log in to synchronize data across devices and access developer API / MCP features.
          </p>
          <a
            href="/api/auth/google"
            className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 active:scale-95 transition-all shadow-sm shadow-primary/25 cursor-pointer"
          >
            Sign in with Google
          </a>
        </div>

        <p className="text-center text-xs text-muted-foreground font-mono pt-2">{versionLabel}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 md:gap-8 animate-in fade-in duration-500 pb-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <SettingsIcon size={20} />
          </div>
          Settings
        </h1>
        <p className="text-muted-foreground text-xs sm:text-sm font-medium">Manage preferences, sync status, and developer API keys</p>
      </header>

      {/* Account & Sync Section (mobile only — on desktop these are in the sidebar) */}
      <section className="p-5 sm:p-6 bg-card border border-border/80 rounded-2xl shadow-xs md:hidden">
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Account & Sync</h2>
        <div className="flex flex-col gap-3">
          {isLoading ? (
            <div className="flex items-center gap-3 py-2 text-sm font-medium text-muted-foreground">
              <Loader2 size={18} className="shrink-0 animate-spin" />
              <span>Loading...</span>
            </div>
          ) : (
            <>
              <div className="flex flex-col px-3.5 py-2.5 bg-muted/60 border border-border/50 rounded-xl">
                <span className="text-[10px] text-muted-foreground font-semibold mb-0.5 uppercase tracking-wider">Synced as</span>
                <span className="text-sm font-semibold text-primary truncate" title={user.email}>
                  {user.email}
                </span>
              </div>
              
              <button 
                onClick={handleResetSync}
                className="flex items-center gap-3 px-3.5 py-3 min-h-[44px] rounded-xl transition-colors text-sm font-semibold text-blue-500 hover:bg-blue-500/10 active:scale-95 cursor-pointer"
              >
                <RefreshCw size={18} className="shrink-0" />
                <span>Force Sync Data</span>
              </button>

              <button 
                onClick={handleLogout}
                className="flex items-center gap-3 px-3.5 py-3 min-h-[44px] rounded-xl transition-colors text-sm font-semibold text-red-500 hover:bg-red-500/10 active:scale-95 cursor-pointer"
              >
                <LogOut size={18} className="shrink-0" />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>
      </section>

      {/* Theme Toggle (mobile only) */}
      <section className="p-5 sm:p-6 bg-card border border-border/80 rounded-2xl shadow-xs md:hidden">
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Appearance</h2>
        <ThemeToggle isSidebarOpen={true} />
      </section>

      {/* Financial Preferences Section */}
      <section className="p-5 sm:p-6 bg-card border border-border/80 rounded-2xl shadow-xs">
        <PreferencesManager />
      </section>

      {/* Data & Backup Section */}
      <section className="p-5 sm:p-6 bg-card border border-border/80 rounded-2xl shadow-xs">
        <DataBackupSetting />
      </section>

      {/* API Key Section */}
      <section className="p-5 sm:p-6 bg-card border border-border/80 rounded-2xl shadow-xs">
        <ApiKeyManager />
      </section>

      {/* MCP Setup Instructions */}
      <section className="p-5 sm:p-6 bg-card border border-border/80 rounded-2xl shadow-xs">
        <McpInstructions />
      </section>

      <p className="text-center text-xs text-muted-foreground font-mono pt-2">{versionLabel}</p>

      <ConfirmModal
        isOpen={showResetSyncModal}
        onClose={() => setShowResetSyncModal(false)}
        onConfirm={handleConfirmResetSync}
        isLoading={isResettingSync}
        title="Force Sync Data"
        description="This will clear local IndexedDB data and re-download your entire transaction history directly from the server. Are you sure you want to continue?"
        variant="warning"
        confirmLabel="Force Sync"
        confirmIcon={RefreshCw}
      />
    </div>
  );
}
