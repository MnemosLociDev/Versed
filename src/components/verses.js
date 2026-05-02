
export const getTypeColor = (type) => {
  switch (type) {
    case 'poll': return 'text-purple-400 border-purple-400/20 bg-purple-400/10';
    case 'debate': return 'text-orange-400 border-orange-400/20 bg-orange-400/10';
    case 'petition': return 'text-brand border-brand/20 bg-brand/10';
    case 'comparison': return 'text-blue-400 border-blue-400/20 bg-blue-400/10';
    default: return 'text-gray-400 border-gray-400/20 bg-gray-400/10';
  }
};

export const renderCardHTML = (verse, state) => {
  const totalVotes = verse.options.reduce((acc, opt) => acc + opt.votes, 0);
  const isRecent = (Date.now() - verse.createdAt) < 86400000;
  
  return `
    <div class="verse-card glass-card rounded-[2.5rem] overflow-hidden transition-all duration-500 flex flex-col h-full animate-slide-up hover:border-brand/40">
      <div class="p-10 flex-1 relative overflow-hidden">
        <!-- Decoration -->
        <div class="absolute -top-12 -right-12 w-32 h-32 bg-brand/5 blur-3xl rounded-full"></div>
        
        ${isRecent ? `
          <div class="absolute -right-12 top-6 bg-brand text-white text-[8px] font-black uppercase tracking-widest px-12 py-1 rotate-45 shadow-lg z-20">
            NEW_SIGNAL
          </div>
        ` : ''}

        <div class="flex justify-between items-start mb-8 relative z-10">
          <span class="px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${getTypeColor(verse.type)}">
            ${verse.type}
          </span>
          ${state.user.role === 'admin' ? `
            <button onclick="handleTakeDown('${verse.id}')" class="text-brand hover:bg-brand/10 p-2.5 rounded-xl transition-all" title="Admin: Moderate Topic">
              <i data-lucide="shield-alert" class="w-5 h-5"></i>
            </button>
          ` : `<div class="flex items-center gap-2 text-[9px] text-gray-500 font-black tracking-widest uppercase">
                 <span class="w-1 h-1 bg-brand rounded-full animate-pulse"></span> SYNCING
               </div>`}
        </div>

        <h3 class="text-3xl font-black mb-4 leading-tight cursor-pointer hover:text-brand transition-colors font-heading relative z-10" onclick="openDetail('${verse.id}')">
          ${verse.title}
        </h3>
        <p class="text-gray-400 text-base mb-10 leading-relaxed font-medium line-clamp-2 relative z-10">${verse.description}</p>
        
        <div class="space-y-4 mb-8 relative z-10">
          ${verse.options.map(opt => {
            const perc = totalVotes > 0 ? (opt.votes / totalVotes * 100).toFixed(1) : 0;
            return `
              <button onclick="vote('${verse.id}', '${opt.id}')" class="relative w-full text-left p-5 rounded-2xl bg-surface-900 shadow-inner border border-surface-700/50 hover:border-brand/40 transition-all overflow-hidden group">
                <div class="relative z-10 flex justify-between items-center">
                  <span class="font-black uppercase tracking-wider text-[10px] text-gray-300 group-hover:text-white transition-colors">${opt.text}</span>
                  <span class="text-brand font-black text-xs">${perc}%</span>
                </div>
                <div class="absolute inset-y-0 left-0 bg-brand/5 transition-all duration-1000 ease-out" style="width: ${perc}%"></div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="px-10 py-6 border-t border-glass-border flex justify-between items-center bg-surface-900/40 relative z-10">
        <div class="flex gap-6 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
           <span class="flex items-center gap-2 hover:text-brand cursor-pointer transition-colors" title="Likes" onclick="event.stopPropagation()"><i data-lucide="heart" class="w-4 h-4"></i> ${verse.likes}</span>
           <span class="flex items-center gap-2" title="Comments"><i data-lucide="message-circle" class="w-4 h-4"></i> ${verse.comments.length}</span>
        </div>
        <button onclick="openDetail('${verse.id}')" class="bg-brand/5 text-brand px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-brand hover:text-white transition-all">
          EXPLORE <i data-lucide="arrow-right" class="w-3 h-3"></i>
        </button>
      </div>
    </div>
  `;
};

export const renderGrid = (state) => {
  const container = document.getElementById('verse-grid');
  if (!container) return;
  container.innerHTML = '';

  const isMainFeed = state.currentPage === 'app' && state.activeFilter === 'all';

  if (isMainFeed && !state.searchQuery) {
    const categories = ['poll', 'debate', 'petition', 'comparison'];
    
    categories.forEach(type => {
      const verses = state.verses.filter(v => v.type === type && !v.isTakenDown);
      if (verses.length === 0) return;

      const section = document.createElement('div');
      section.className = 'mb-16';
      section.innerHTML = `
        <div class="flex items-center justify-between mb-8">
          <h3 class="text-2xl font-black uppercase tracking-tighter font-heading flex items-center gap-3">
            <span class="w-2 h-8 bg-brand rounded-full"></span> ${type}s
          </h3>
          <button onclick="setFilter('${type}')" class="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-brand transition-all flex items-center gap-2">
            View All <i data-lucide="arrow-right" class="w-3 h-3"></i>
          </button>
        </div>
        <div class="horizontal-scroll pb-6">
          ${verses.map(v => renderCardHTML(v, state)).join('')}
        </div>
      `;
      container.appendChild(section);
    });
    container.className = 'flex flex-col w-full';
  } else {
    container.className = 'grid grid-cols-1 md:grid-cols-2 gap-8';
    
    let filtered = state.verses.filter(v => {
      if (v.isTakenDown) return false;
      
      const matchesFilter = state.activeFilter === 'all' || v.type === state.activeFilter;
      const matchesSearch = !state.searchQuery || 
        v.title.toLowerCase().includes(state.searchQuery) ||
        v.description.toLowerCase().includes(state.searchQuery) ||
        v.type.toLowerCase().includes(state.searchQuery) ||
        v.creatorName.toLowerCase().includes(state.searchQuery);

      if (state.currentPage === 'trending') return matchesSearch;
      return matchesFilter && matchesSearch;
    });

    if (state.currentPage === 'trending') {
      filtered = [...filtered].sort((a, b) => (b.likes + b.comments.length) - (a.likes + a.comments.length));
    }

    const emptyState = document.getElementById('empty-state');
    if (filtered.length === 0) emptyState?.classList.remove('hidden');
    else emptyState?.classList.add('hidden');

    filtered.forEach(verse => {
      const card = document.createElement('div');
      card.innerHTML = renderCardHTML(verse, state);
      container.appendChild(card.firstElementChild);
    });
  }
};
