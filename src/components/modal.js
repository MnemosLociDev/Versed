
export const renderModal = (state) => {
  const container = document.getElementById('modal-container');
  if (!container) return;

  if (state.isCreating) {
    container.innerHTML = `
      <div class="bg-surface-800 border border-surface-700 p-12 rounded-[3rem] w-full max-w-3xl shadow-[0_0_100px_rgba(244,63,94,0.1)] relative animate-slide-up">
        <button onclick="closeModal()" class="absolute top-8 right-8 p-3 text-gray-500 hover:text-white transition-all">
          <i data-lucide="x" class="w-8 h-8"></i>
        </button>
        <div class="mb-12 text-center">
           <h2 class="text-5xl font-black mb-3 uppercase tracking-tighter font-heading">Start a Discussion</h2>
           <p class="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em]">Every great change begins with a question</p>
        </div>
        
        <form onsubmit="createVerse(event)" class="space-y-10">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
             <div>
                <label class="text-[10px] font-black text-gray-500 uppercase mb-4 block tracking-widest">Format</label>
                <select id="v-type" class="w-full bg-surface-900 border border-surface-700 rounded-2xl p-5 text-sm focus:border-brand outline-none transition-all appearance-none cursor-pointer font-bold">
                  <option value="poll">Standard Poll</option>
                  <option value="debate">Open Debate</option>
                  <option value="petition">Public Petition</option>
                  <option value="comparison">Option Match-up</option>
                </select>
             </div>
             <div>
                <label class="text-[10px] font-black text-gray-500 uppercase mb-4 block tracking-widest">Headline Topic</label>
                <input id="v-title" type="text" placeholder="e.g. Mandatory 3-day weekends" class="w-full bg-surface-900 border border-surface-700 rounded-2xl p-5 text-sm focus:border-brand outline-none transition-all placeholder:text-gray-700 font-bold" required />
             </div>
          </div>
          <div>
            <label class="text-[10px] font-black text-gray-500 uppercase mb-4 block tracking-widest">Tell the story</label>
            <textarea id="v-desc" placeholder="Provide context, evidence, or your personal take on the matter..." class="w-full bg-surface-900 border border-surface-700 rounded-3xl p-6 text-sm h-40 resize-none outline-none focus:border-brand transition-all placeholder:text-gray-700 font-medium leading-relaxed"></textarea>
          </div>
          <div>
             <label class="text-[10px] font-black text-gray-500 uppercase mb-4 block tracking-widest">The Choices</label>
             <input id="v-opts" type="text" placeholder="Choice A, Choice B, Choice C" class="w-full bg-surface-900 border border-surface-700 rounded-2xl p-5 text-sm outline-none focus:border-brand transition-all placeholder:text-gray-700 font-bold" required />
             <p class="text-[9px] text-gray-600 mt-4 italic font-black uppercase tracking-widest">*Separate your available voting options with commas.</p>
          </div>
          <button type="submit" class="w-full bg-brand text-white font-black py-6 rounded-3xl uppercase tracking-[0.3em] text-xl hover:opacity-90 hover:scale-[1.02] transition-all shadow-2xl shadow-brand/30 active:scale-95 flex items-center justify-center gap-4">
            <i data-lucide="send" class="w-6 h-6"></i> Share with the World
          </button>
        </form>
      </div>
    `;
    container.classList.remove('hidden');
  } else if (state.isViewingProfile) {
    container.innerHTML = `
      <div class="bg-surface-800 border border-surface-700 p-12 rounded-[4rem] w-full max-w-2xl shadow-2xl relative animate-slide-up overflow-hidden">
        <button onclick="closeModal()" class="absolute top-8 right-8 p-3 text-gray-500 hover:text-white transition-all z-10">
          <i data-lucide="x" class="w-8 h-8"></i>
        </button>
        
        <!-- Background Glow -->
        <div class="absolute -top-24 -right-24 w-64 h-64 bg-brand/10 blur-[100px] rounded-full"></div>
        
        <div class="relative flex flex-col items-center">
          <div class="w-32 h-32 bg-brand/10 border-4 border-brand/20 rounded-[2.5rem] flex items-center justify-center text-brand font-black text-6xl shadow-2xl mb-8 font-heading rotate-12">
            ${state.user.name[0].toUpperCase()}
          </div>
          
          <h2 class="text-4xl font-black uppercase tracking-tighter font-heading mb-2">${state.user.name}</h2>
          <div class="px-4 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand text-[10px] font-black uppercase tracking-widest mb-12">
            Level 08 ${state.user.role}
          </div>
          
          <div class="grid grid-cols-2 gap-6 w-full mb-12">
            <div class="p-8 bg-surface-900 border border-surface-700 rounded-3xl text-center">
              <div class="text-3xl font-black font-heading mb-1">124</div>
              <div class="text-[9px] text-gray-600 font-black uppercase tracking-widest">Discussions Joined</div>
            </div>
            <div class="p-8 bg-surface-900 border border-surface-700 rounded-3xl text-center">
              <div class="text-3xl font-black font-heading mb-1">09</div>
              <div class="text-[9px] text-gray-600 font-black uppercase tracking-widest">Active Proposals</div>
            </div>
          </div>
          
          <div class="w-full space-y-4">
             <button class="w-full p-5 bg-surface-700/50 border border-surface-700 rounded-2xl flex items-center justify-between group hover:border-brand/40 transition-all">
                <span class="flex items-center gap-4 text-sm font-bold">
                  <i data-lucide="settings" class="w-5 h-5 text-gray-500 group-hover:text-brand"></i> Account & Security
                </span>
                <i data-lucide="chevron-right" class="w-4 h-4 text-gray-600"></i>
             </button>
             <button class="w-full p-5 bg-surface-700/50 border border-surface-700 rounded-2xl flex items-center justify-between group hover:border-brand/40 transition-all">
                <span class="flex items-center gap-4 text-sm font-bold">
                  <i data-lucide="bell" class="w-5 h-5 text-gray-500 group-hover:text-brand"></i> Notification Preferences
                </span>
                 <i data-lucide="chevron-right" class="w-4 h-4 text-gray-600"></i>
             </button>
             <button onclick="navigate('landing')" class="w-full p-6 bg-brand/10 border border-brand/30 border-dashed rounded-3xl flex items-center justify-center gap-3 text-brand font-black uppercase tracking-[0.2em] hover:bg-brand hover:text-white transition-all shadow-xl shadow-brand/10 mt-8">
               <i data-lucide="log-out" class="w-5 h-5"></i> Log out
             </button>
          </div>
        </div>
      </div>
    `;
    container.classList.remove('hidden');
  } else if (state.selectedVerseId) {
    const verse = state.verses.find(v => v.id === state.selectedVerseId);
    if (!verse) return;
    
    container.innerHTML = `
      <div class="bg-surface-800 border border-surface-700 rounded-[4rem] w-full max-w-6xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-slide-up">
        <div class="p-10 border-b border-surface-700 flex justify-between items-center bg-surface-900/60">
          <div class="flex items-center gap-6">
            <div class="w-12 h-12 bg-brand/10 border border-brand/20 rounded-2xl flex items-center justify-center text-brand">
              <i data-lucide="bar-chart-2" class="w-6 h-6"></i>
            </div>
            <div>
              <span class="text-[10px] font-black text-brand uppercase tracking-[0.3em] mb-1 block">Discussion Stats</span>
              <h2 class="text-4xl font-black uppercase tracking-tighter font-heading">${verse.title}</h2>
            </div>
          </div>
          <button onclick="closeModal()" class="p-4 text-gray-500 hover:text-white transition-all"><i data-lucide="x" class="w-8 h-8"></i></button>
        </div>
        
        <div class="flex-1 overflow-y-auto p-12 scrollbar-hide grid lg:grid-cols-2 gap-20">
           <!-- Left Side -->
           <div>
              <div class="mb-12 bg-surface-700/30 p-10 rounded-[2.5rem] border border-surface-700">
                <h4 class="text-[10px] font-black text-gray-500 mb-6 uppercase tracking-widest">Topic Overview</h4>
                <p class="text-gray-300 text-lg leading-relaxed font-medium italic">"${verse.description}"</p>
              </div>
              
              <h4 class="text-[10px] font-black text-gray-500 mb-8 uppercase tracking-widest leading-none">Participation Breakdown</h4>
              <div class="space-y-8">
                 ${verse.options.map(opt => {
                   const total = verse.options.reduce((a, b) => a + b.votes, 0);
                   const p = total > 0 ? (opt.votes / total * 100).toFixed(1) : 0;
                   return `
                     <div class="p-8 bg-surface-700/20 border border-surface-700 rounded-3xl group hover:border-brand/30 transition-all">
                        <div class="flex justify-between text-base font-black mb-4 uppercase tracking-wider">
                           <span>${opt.text}</span> 
                           <span class="text-brand font-black">${opt.votes.toLocaleString()} Votes</span>
                        </div>
                        <div class="h-3 bg-surface-900 rounded-full overflow-hidden shadow-inner">
                           <div class="h-full bg-brand transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(244,63,94,0.3)]" style="width: ${p}%"></div>
                        </div>
                     </div>
                   `;
                 }).join('')}
              </div>
           </div>
           
           <!-- Right Side -->
           <div class="flex flex-col h-full bg-surface-900/60 p-10 rounded-[3rem] border border-surface-700">
              <h4 class="text-[10px] font-black text-gray-500 mb-10 uppercase tracking-widest flex justify-between leading-none items-center">
                <span>The Community Voice</span>
                <span class="px-3 py-1 bg-surface-800 rounded-lg text-brand">${verse.comments.length} Comments</span>
              </h4>
              
              <div class="flex-1 space-y-8 mb-10 overflow-y-auto pr-4 scrollbar-hide">
                 ${verse.comments.length === 0 ? `
                   <div class="flex flex-col items-center justify-center py-24 opacity-20">
                     <i data-lucide="message-square" class="w-16 h-16 mb-6"></i>
                     <div class="text-[10px] font-black uppercase tracking-widest">No comments yet. Be the first to speak.</div>
                   </div>
                 ` : verse.comments.map(c => `
                   <div class="p-6 bg-surface-800 rounded-3xl border border-surface-700/60 shadow-lg transform hover:scale-[1.02] transition-all">
                      <div class="flex justify-between items-center mb-4">
                        <div class="text-xs font-black text-brand uppercase italic font-heading tracking-widest">${c.userName}</div>
                        <div class="text-[9px] text-gray-600 font-bold uppercase tracking-widest">Top Contributor</div>
                      </div>
                      <p class="text-base text-gray-400 leading-relaxed font-medium">${c.text}</p>
                   </div>
                 `).reverse().join('')}
              </div>
              
              <div class="flex gap-4">
                <input type="text" id="comment-input" placeholder="Share your perspective..." class="flex-1 bg-surface-900 border border-surface-700 rounded-2xl p-5 text-sm outline-none focus:border-brand transition-all font-bold placeholder:text-gray-800" autocomplete="off" />
                <button onclick="addComment()" class="p-5 bg-brand text-white rounded-2xl hover:opacity-90 hover:scale-110 transition-all shadow-xl shadow-brand/40">
                  <i data-lucide="send" class="w-6 h-6"></i>
                </button>
              </div>
           </div>
        </div>
      </div>
    `;
    container.classList.remove('hidden');
  } else {
    container.classList.add('hidden');
  }
};
