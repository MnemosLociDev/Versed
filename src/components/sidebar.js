
export const renderSidebar = (state) => {
  const sidebar = document.getElementById('sidebar-container');
  if (!sidebar) return;
  
  sidebar.innerHTML = `
    <div class="liquid-sidebar glass-morphism flex flex-col gap-6 items-center">
      <div class="sidebar-toggle-hint">
        <i data-lucide="chevron-right" class="w-4 h-4 text-white"></i>
      </div>
      
      <div class="flex flex-col gap-2">
        <button id="theme-toggle" class="p-3 rounded-xl hover:bg-brand/10 transition-all text-gray-500 hover:text-brand flex flex-col items-center gap-1 group" title="Toggle Theme">
          <div class="relative w-6 h-6 flex items-center justify-center">
            <i data-lucide="sun" class="w-5 h-5 absolute transition-all duration-500 ${state.theme === 'dark' ? 'scale-0 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'}"></i>
            <i data-lucide="moon" class="w-5 h-5 absolute transition-all duration-500 ${state.theme === 'light' ? 'scale-0 -rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'}"></i>
          </div>
          <span class="text-[7px] font-black uppercase opacity-0 group-hover:opacity-100 transition-opacity tracking-widest">${state.theme}</span>
        </button>
      </div>

      <div class="w-8 h-px bg-surface-700"></div>

      <button onclick="navigate('app')" class="p-3 rounded-xl hover:bg-brand/10 transition-all ${state.currentPage === 'app' ? 'text-brand bg-brand/5' : 'text-gray-500 hover:text-brand'}" title="Feed">
        <i data-lucide="layout-grid" class="w-6 h-6"></i>
      </button>

      <button onclick="navigate('trending')" class="p-3 rounded-xl hover:bg-brand/10 transition-all ${state.currentPage === 'trending' ? 'text-brand bg-brand/5' : 'text-gray-500 hover:text-brand'}" title="Trending Topics">
        <i data-lucide="trending-up" class="w-6 h-6"></i>
      </button>

      <button onclick="openCreator()" class="p-4 bg-brand text-white rounded-2xl shadow-lg shadow-brand/20 hover:scale-110 transition-all mt-2" title="New Topic">
        <i data-lucide="plus" class="w-6 h-6"></i>
      </button>

      <div class="flex-1"></div>

      <button onclick="openProfile()" class="mb-4 group relative" title="Profile">
        <div class="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand font-black group-hover:bg-brand group-hover:text-white transition-all shadow-lg group-hover:shadow-brand/20">
          ${state.user.name[0].toUpperCase()}
        </div>
      </button>
    </div>
  `;
  
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.onclick = () => window.toggleTheme();
  if (typeof lucide !== 'undefined') lucide.createIcons();
};

