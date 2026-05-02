
export const renderSidebar = (state) => {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  const isDark = state.theme === 'dark';

  container.innerHTML = `
    <div class="liquid-sidebar">
      <!-- Icon Strip (The Pill) -->
      <aside class="sidebar-strip">
        <div class="sidebar-item active-pill mb-12">
          <i data-lucide="sparkles" class="w-6 h-6"></i>
        </div>
        
        <div onclick="navigate('app')" class="sidebar-item ${state.currentPage === 'app' ? 'active' : ''}">
          <i data-lucide="home" class="w-5 h-5"></i>
        </div>
        
        <div class="sidebar-item">
          <i data-lucide="message-square" class="w-5 h-5"></i>
        </div>
        
        <div class="sidebar-item" onclick="openCreator()">
          <i data-lucide="plus-square" class="w-5 h-5 text-brand"></i>
        </div>
        
        <div class="sidebar-item">
          <i data-lucide="layout" class="w-5 h-5"></i>
        </div>
        
        <div onclick="navigate('trending')" class="sidebar-item ${state.currentPage === 'trending' ? 'active' : ''}">
          <i data-lucide="compass" class="w-5 h-5"></i>
        </div>

        <div class="flex-1"></div>

        <div onclick="openProfile()" class="sidebar-item mb-4">
          <div class="w-8 h-8 rounded-lg bg-brand/10 border border-brand/20 flex items-center justify-center text-brand font-black text-[10px]">
             ${state.user.name[0].toUpperCase()}
          </div>
        </div>
        
        <div onclick="toggleTheme()" class="sidebar-item">
          <i data-lucide="${isDark ? 'sun' : 'moon'}" class="w-5 h-5"></i>
        </div>
      </aside>

      <!-- Expandable Detail Panel -->
      <div class="sidebar-panel">
        <div class="panel-content">
          <div class="panel-label">
            <i data-lucide="sparkles" class="w-3 h-3"></i> Menu
          </div>

          <nav class="space-y-1">
            <div onclick="navigate('app')" class="panel-link ${state.currentPage === 'app' ? 'active' : ''}">
              <span>Home</span>
            </div>
            
            <div class="panel-link flex items-center justify-between">
              <span>Messages</span>
              <span class="bg-surface-900 border border-surface-700 w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold">2</span>
            </div>

            <div class="panel-link">
              <span>Integrations</span>
              <i data-lucide="plus" class="w-3 h-3 text-gray-600"></i>
            </div>

            <div class="panel-link highlight mt-6">
              <div class="flex items-center gap-3">
                <i data-lucide="layers" class="w-4 h-4"></i>
                <span>Active Verse</span>
              </div>
              <i data-lucide="minus" class="w-3 h-3 opacity-40"></i>
            </div>
            
            <div class="mt-2 space-y-1">
              <a href="#" onclick="setFilter('debate')" class="sub-link ${state.activeFilter === 'debate' ? 'text-brand border-brand' : ''}">Social Debates</a>
              <a href="#" onclick="setFilter('petition')" class="sub-link">Global Petitions</a>
              <a href="#" onclick="setFilter('comparison')" class="sub-link">Option Matchups</a>
            </div>

            <div class="panel-label mt-12 flex justify-between items-center pr-2">
              <span>Folders (3)</span>
              <i data-lucide="folder" class="w-3 h-3 opacity-30"></i>
            </div>
            
            <div class="panel-link">
              <span>Saved Petitions</span>
            </div>
            <div class="panel-link">
              <span>My Contributions</span>
            </div>
            <div class="panel-link">
              <span>Archive</span>
            </div>
          </nav>
        </div>
      </div>
    </div>
  `;
  if (typeof lucide !== 'undefined') lucide.createIcons();
};
