
import { renderGrid } from '../components/verses.js';

export const renderApp = (container, state) => {
  container.innerHTML = `
    <div class="min-h-screen border-x border-surface-700 max-w-[1600px] mx-auto shadow-2xl relative bg-surface-900 flex flex-col">
      <!-- Navbar -->
      <nav class="border-b border-surface-700 bg-surface-900/80 backdrop-blur-md sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div class="flex items-center gap-2 cursor-pointer group" onclick="navigate('landing')">
            <div class="w-9 h-9 bg-brand flex items-center justify-center rotate-45 group-hover:rotate-0 transition-all duration-500">
              <span class="text-white font-black text-xl -rotate-45 group-hover:rotate-0 transition-all duration-500 font-heading">V</span>
            </div>
            <span class="text-2xl font-black tracking-tighter uppercase font-heading">Verses</span>
          </div>

          <div class="hidden md:flex items-center bg-surface-800 border border-surface-700 rounded-2xl px-5 py-2.5 w-full max-w-[200px] lg:max-w-[400px] group focus-within:border-brand/40 transition-colors mx-4">
            <i data-lucide="search" class="w-4 h-4 text-gray-500 group-focus-within:text-brand"></i>
            <input type="text" id="search-input" value="${state.searchQuery}" oninput="handleSearch(this.value)" placeholder="Search..." class="bg-transparent border-none focus:outline-none text-xs ml-3 w-full text-gray-200 placeholder-gray-600 font-medium" />
          </div>

          <div class="flex items-center gap-6">
            <div class="hidden sm:flex items-center gap-2 border-r border-surface-700 pr-6 mr-2">
              <button data-role="user" onclick="setRole('user')" class="role-btn p-2 rounded-lg transition-all ${state.user.role === 'user' ? 'bg-brand/10 text-brand' : 'text-gray-500'}"><i data-lucide="user" class="w-4 h-4"></i></button>
              <button data-role="creator" onclick="setRole('creator')" class="role-btn p-2 rounded-lg transition-all ${state.user.role === 'creator' ? 'bg-brand/10 text-brand' : 'text-gray-500'}"><i data-lucide="pen-tool" class="w-4 h-4"></i></button>
              <button data-role="admin" onclick="setRole('admin')" class="role-btn p-2 rounded-lg transition-all ${state.user.role === 'admin' ? 'bg-brand/10 text-brand' : 'text-gray-500'}"><i data-lucide="shield" class="w-4 h-4"></i></button>
            </div>
            <div class="hidden sm:block text-right">
              <div class="text-[10px] font-bold uppercase text-brand leading-none mb-1 font-heading">${state.user.role}</div>
              <div class="text-xs font-medium text-gray-400 leading-none">${state.user.name}</div>
            </div>
          </div>
        </div>
      </nav>

      <div class="flex flex-1 overflow-hidden">
        <!-- Main Scrollable Feed Area -->
        <main class="flex-1 overflow-y-auto p-10 scrollbar-hide">
          <header class="mb-12">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div>
                <h1 class="text-5xl font-black uppercase tracking-tighter mb-4 font-heading">
                  ${state.currentPage === 'trending' ? 'Popular <span class="text-brand">Today</span>' : 'Your <span class="text-brand">Feed</span>'}
                </h1>
                <p class="text-gray-500 font-medium">${state.currentPage === 'trending' ? 'The discussions gaining the most traction right now.' : 'Curated debates and petitions based on what the community is talking about.'}</p>
              </div>
              
              <div class="flex bg-surface-800 p-1.5 rounded-2xl border border-surface-700 shadow-inner">
                ${['all', 'poll', 'debate', 'petition', 'comparison'].map(filter => `
                  <button onclick="setFilter('${filter}')" class="px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${state.activeFilter === filter ? 'bg-brand text-white shadow-md' : 'text-gray-500 hover:text-gray-300'}">${filter}</button>
                `).join('')}
              </div>
            </div>
          </header>

          <!-- Featured Spotlight -->
          ${state.currentPage === 'app' && state.activeFilter === 'all' ? renderFeaturedSpotlight(state) : ''}

          <!-- Verse Grid -->
          <div id="verse-grid" class="flex flex-col w-full"></div>
          
          <div id="empty-state" class="hidden flex flex-col items-center justify-center py-32 text-gray-600 border-2 border-dashed border-surface-800 rounded-[2.5rem]">
            <i data-lucide="frown" class="w-12 h-12 mb-4 opacity-20"></i>
            <p class="font-bold text-sm">Nothing here matches your filters.</p>
          </div>
        </main>

        <!-- Robust Side Activity Panel -->
        <aside class="hidden xl:flex flex-col w-96 border-l border-surface-700 bg-surface-800/20 p-8 overflow-y-auto scrollbar-hide">
          ${renderSideActivity(state)}
        </aside>
      </div>
    </div>
  `;
  renderGrid(state);
};

const renderFeaturedSpotlight = (state) => {
  const featured = state.verses.find(v => v.isFeatured);
  if (!featured) return '';
  const totalVotes = featured.options.reduce((acc, opt) => acc + opt.votes, 0);

  return `
    <section class="mb-12">
      <div class="relative bg-surface-800 border border-surface-700 rounded-[3rem] overflow-hidden p-10 group hover:border-brand/40 transition-all shadow-2xl">
        <div class="absolute top-0 right-0 p-8">
           <span class="px-4 py-1.5 bg-brand text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-brand/20 rotate-3 inline-block">Featured Topic</span>
        </div>
        
        <div class="max-w-3xl relative z-10">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 rounded-xl bg-surface-700 flex items-center justify-center text-brand">
              <i data-lucide="star" class="w-5 h-5 fill-current"></i>
            </div>
            <span class="text-[10px] text-gray-500 font-black uppercase tracking-widest">Global discussion • ${featured.likes} likes</span>
          </div>

          <h2 class="text-4xl md:text-5xl font-black mb-6 leading-tight font-heading">${featured.title}</h2>
          <p class="text-lg text-gray-400 mb-10 leading-relaxed font-medium">${featured.description}</p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${featured.options.map(opt => {
              const perc = totalVotes > 0 ? (opt.votes / totalVotes * 100).toFixed(1) : 0;
              return `
                <div onclick="vote('${featured.id}', '${opt.id}')" class="bg-surface-900 border border-surface-700 p-6 rounded-3xl cursor-pointer hover:border-brand transition-all relative overflow-hidden group/opt">
                  <div class="flex justify-between items-center mb-3 relative z-10">
                    <span class="font-black uppercase tracking-wide text-xs">${opt.text}</span>
                    <span class="text-brand font-black">${perc}%</span>
                  </div>
                  <div class="h-1.5 w-full bg-surface-800 rounded-full overflow-hidden relative z-10">
                    <div class="h-full bg-brand transition-all duration-1000" style="width: ${perc}%"></div>
                  </div>
                  <div class="absolute inset-0 bg-brand/5 opacity-0 group-hover/opt:opacity-100 transition-opacity"></div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
        
        <!-- Decorative Glow -->
        <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-brand/5 blur-[100px] rounded-full"></div>
      </div>
    </section>
  `;
};

const renderSideActivity = (state) => {
  return `
    <div class="mb-10">
      <h3 class="text-xs font-black uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center gap-2">
        <span class="w-1.5 h-1.5 bg-brand rounded-full animate-pulse"></span> Community Activity
      </h3>
      <div class="space-y-6">
        ${[1, 2, 3, 4, 5].map(i => `
          <div class="flex gap-4 group">
            <div class="w-8 h-8 rounded-lg bg-surface-700 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-gray-500 group-hover:text-brand transition-colors">
              ${['A', 'M', 'K', 'J', 'S'][i-1]}
            </div>
            <div>
              <p class="text-xs text-gray-300 font-medium leading-tight mb-1">
                <span class="font-bold text-white">${['Alex', 'Maya', 'Ken', 'Jazz', 'Sam'][i-1]}</span> 
                ${['voted on', 'commented in', 'supported', 'liked', 'shared'][i-1]} 
                <span class="text-brand hover:underline cursor-pointer">"${state.verses[i%state.verses.length].title.substring(0, 20)}..."</span>
              </p>
              <span class="text-[9px] text-gray-600 font-bold uppercase tracking-wider">${i * 3}m ago</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="mt-auto pt-8 border-t border-surface-700">
      <div class="bg-brand/5 border border-brand/20 p-6 rounded-3xl relative overflow-hidden">
        <div class="absolute -top-4 -right-4 w-16 h-16 bg-brand opacity-10 rounded-full blur-2xl"></div>
        <h4 class="text-sm font-black mb-2 text-brand uppercase tracking-wider">Start a Conversation</h4>
        <p class="text-[11px] text-gray-400 font-medium mb-4 leading-relaxed">Have a topic you want the world to weigh in on? Launch your own Verse now.</p>
        <button onclick="openCreator()" class="w-full py-3 bg-brand text-white font-black text-[10px] rounded-xl uppercase tracking-widest hover:opacity-90 transition-all shadow-lg shadow-brand/20">Create Now</button>
      </div>
    </div>
  `;
}
