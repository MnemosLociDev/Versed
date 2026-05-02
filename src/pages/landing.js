
export const renderLanding = (container) => {
  container.innerHTML = `
    <div class="min-h-screen flex flex-col">
      <!-- Landing Navbar -->
      <nav class="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div class="flex items-center gap-2 cursor-pointer" onclick="navigate('landing')">
          <div class="w-8 h-8 bg-brand flex items-center justify-center rotate-45">
            <span class="text-white font-black text-xl -rotate-45 font-heading">V</span>
          </div>
          <span class="text-2xl font-black tracking-tighter uppercase font-heading">Verses</span>
        </div>
        <div class="flex gap-4">
          <button onclick="navigate('login')" class="px-6 py-2 text-sm font-bold hover:text-brand transition-colors uppercase tracking-widest">LOG_IN</button>
          <button onclick="navigate('signup')" class="px-6 py-2 text-sm font-black bg-brand hover:bg-opacity-90 text-white rounded-lg transition-all shadow-lg shadow-brand/20 uppercase tracking-widest">GET_STARTED</button>
        </div>
      </nav>

      <!-- Hero Section -->
      <main class="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-4xl mx-auto py-24 md:py-32">
        <div class="inline-block px-4 py-1 rounded-full border border-brand/20 bg-brand/5 text-brand text-[10px] font-bold tracking-[0.3em] mb-8 animate-pulse">
          BETA ACCESS NOW OPEN
        </div>
        <h1 class="text-6xl md:text-[120px] font-black uppercase tracking-tighter leading-[0.85] mb-8 font-heading">
          Where the world <br /> <span class="text-brand">finds its voice.</span>
        </h1>
        <p class="text-xl text-gray-400 mb-12 max-w-2xl font-medium leading-relaxed">
          Verses is a platform for meaningful debate and collective action. No algorithms, no bots—just pure human consensus on the topics that matter.
        </p>
        <div class="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
          <button onclick="navigate('signup')" class="px-12 py-6 bg-brand text-white font-black rounded-2xl text-xl hover:scale-105 transition-all shadow-2xl shadow-brand/30 uppercase tracking-widest">
            Join the Discussion
          </button>
          <button onclick="navigate('app')" class="px-12 py-6 bg-surface-800 border border-surface-700 text-white font-black rounded-2xl text-xl hover:bg-surface-700 transition-all uppercase tracking-widest">
            Explore the Feed
          </button>
        </div>
        
        <!-- Social Proof/Stats -->
        <div class="mt-32 grid grid-cols-2 md:grid-cols-4 gap-12 text-center w-full max-w-5xl">
          <div class="p-8 border border-surface-700 bg-surface-800/20 rounded-3xl">
            <div class="text-5xl font-black font-heading mb-2">1.2M</div>
            <div class="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none">Global Votes</div>
          </div>
          <div class="p-8 border border-surface-700 bg-surface-800/20 rounded-3xl">
            <div class="text-5xl font-black font-heading mb-2">42K</div>
            <div class="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none">Active Petitions</div>
          </div>
          <div class="p-8 border border-surface-700 bg-surface-800/20 rounded-3xl">
            <div class="text-5xl font-black font-heading mb-2">99.9%</div>
            <div class="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none">Security Rating</div>
          </div>
          <div class="p-8 border border-surface-700 bg-surface-800/20 rounded-3xl">
            <div class="text-5xl font-black font-heading mb-2">IMS</div>
            <div class="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none">Real-time Sync</div>
          </div>
        </div>
      </main>

      <footer class="p-12 border-t border-surface-700 mt-24">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-gray-600 font-bold tracking-[0.2em] uppercase">
          <span>© 2024 VERSES_SYS_v2.0.4</span>
          <div class="flex gap-8">
            <span class="hover:text-brand cursor-pointer transition-colors">Protocol</span>
            <span class="hover:text-brand cursor-pointer transition-colors">Privacy</span>
            <span class="hover:text-brand cursor-pointer transition-colors">Security</span>
          </div>
          <span class="flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-brand animate-pulse"></span> SYSTEM_NOMINAL
          </span>
        </div>
      </footer>
    </div>
  `;
};
