import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthView } from './components/views/AuthView';
import { HomeView } from './components/views/HomeView';
import { MessagesView } from './components/views/MessagesView';
import { ProfileView } from './components/views/ProfileView';
import { User, ViewState } from './types';
import { CURRENT_USER_MOCK } from './constants';
import { Home, MessageCircle, User as UserIcon, LogOut, Code } from 'lucide-react';

const App = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('auth');
  const [friendCodeInput, setFriendCodeInput] = useState('');
  const [showFriendModal, setShowFriendModal] = useState(false);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentView('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('auth');
  };

  const handleAddFriend = () => {
    if(!friendCodeInput) return;
    // Mock Logic
    alert(`Request sent to code: ${friendCodeInput}`);
    setFriendCodeInput('');
    setShowFriendModal(false);
  };

  if (currentView === 'auth') {
    return <AuthView onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center">
        {/* Dark Overlay for Readability */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-0"></div>

        {/* Desktop Sidebar / Mobile Bottom Nav */}
        <div className="relative z-10 flex flex-col-reverse md:flex-row w-full h-full max-w-7xl mx-auto md:p-8">
            
            {/* Navigation Bar */}
            <nav className="md:w-24 w-full md:h-full h-20 bg-black/40 backdrop-blur-xl border-t md:border border-white/10 md:rounded-2xl flex md:flex-col justify-around items-center py-4 md:py-8 shrink-0 z-50">
                <button 
                    onClick={() => setCurrentView('home')}
                    className={`p-3 rounded-xl transition-all ${currentView === 'home' ? 'bg-blue-500/20 text-blue-400 shadow-lg shadow-blue-500/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                    <Home size={28} />
                </button>
                <button 
                    onClick={() => setCurrentView('messages')}
                    className={`p-3 rounded-xl transition-all ${currentView === 'messages' ? 'bg-purple-500/20 text-purple-400 shadow-lg shadow-purple-500/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                    <MessageCircle size={28} />
                </button>
                <button 
                    onClick={() => setShowFriendModal(true)}
                    className="p-3 rounded-xl text-gray-400 hover:text-green-400 hover:bg-white/5 transition-all md:my-auto"
                >
                    <Code size={28} />
                </button>
                <button 
                    onClick={() => setCurrentView('profile')}
                    className={`p-3 rounded-xl transition-all ${currentView === 'profile' ? 'bg-pink-500/20 text-pink-400 shadow-lg shadow-pink-500/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                    <UserIcon size={28} />
                </button>
                <button 
                    onClick={handleLogout}
                    className="hidden md:block p-3 rounded-xl text-red-400 hover:bg-red-500/10 mt-auto"
                >
                    <LogOut size={28} />
                </button>
            </nav>

            {/* Main Content Area */}
            <main className="flex-1 md:ml-6 h-full overflow-hidden bg-black/30 backdrop-blur-md md:rounded-2xl border border-white/10 shadow-2xl relative">
                {currentView === 'home' && <HomeView />}
                {currentView === 'messages' && currentUser && <MessagesView currentUser={currentUser} />}
                {currentView === 'profile' && currentUser && (
                    <ProfileView 
                        user={currentUser} 
                        onUpdate={(u) => setCurrentUser(u)} 
                    />
                )}
            </main>

        </div>

        {/* Global Modal for Adding Friend */}
        {showFriendModal && (
            <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl w-full max-w-sm shadow-2xl">
                    <h3 className="text-xl font-bold mb-4">Add Friend</h3>
                    <p className="text-sm text-gray-400 mb-4">Enter a unique code to send a request.</p>
                    <input 
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 mb-4 text-white focus:outline-none focus:border-green-400/50"
                        placeholder="e.g. A7B8C9"
                        value={friendCodeInput}
                        onChange={(e) => setFriendCodeInput(e.target.value.toUpperCase())}
                    />
                    <div className="flex gap-3">
                        <button onClick={() => setShowFriendModal(false)} className="flex-1 py-3 rounded-xl text-gray-300 hover:bg-white/5">Cancel</button>
                        <button onClick={handleAddFriend} className="flex-1 py-3 rounded-xl bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30 font-bold">Send</button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error("Could not find root element to mount to");
const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);