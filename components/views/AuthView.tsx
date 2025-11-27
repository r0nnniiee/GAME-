import React, { useState } from 'react';
import { GlassCard, GlassInput, GlassButton } from '../GlassComponents';
import { User } from '../../types';
import { Gamepad2 } from 'lucide-react';

interface AuthViewProps {
  onLogin: (user: User) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const generateCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const handleSubmit = () => {
    setError('');
    setSuccess('');

    // Validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all required fields.');
      return;
    }
    
    if (!isLogin) {
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      if (!formData.username) {
        setError('Username is required.');
        return;
      }
    }

    // Simulate API call
    setTimeout(() => {
      if (isLogin) {
        // Mock Login
        if (formData.email.includes('error')) {
          setError('Invalid credentials.');
        } else {
           // Return a mock user
           const user: User = {
             id: 'new_session_user',
             uniqueCode: 'TEST01',
             username: 'DemoUser',
             email: formData.email,
             avatar: 'https://picsum.photos/200/200',
             bio: 'Freshly signed in.',
             rank: 'Iron',
             level: 1,
             yearsExperience: 0,
             games: [],
             gallery: [],
             friends: []
           };
           onLogin(user);
        }
      } else {
        // Mock Signup
        setSuccess(`Account created! Your unique code is ${generateCode()}. Logging in...`);
        setTimeout(() => {
          const newUser: User = {
            id: `user_${Date.now()}`,
            uniqueCode: generateCode(),
            username: formData.username,
            email: formData.email,
            avatar: 'https://picsum.photos/200/200',
            bio: 'Hi, I am new here!',
            rank: 'Iron',
            level: 1,
            yearsExperience: 1,
            games: [],
            gallery: [],
            friends: []
          };
          onLogin(newUser);
        }, 1500);
      }
    }, 800);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="mb-8 text-center animate-pulse">
        <Gamepad2 size={64} className="text-blue-400 mx-auto mb-4" />
        <h1 className="text-4xl font-gamer font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          GAMERS MATCH
        </h1>
        <p className="text-white/60">Connect. Contract. Conquer.</p>
      </div>

      <GlassCard className="w-full max-w-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          {isLogin ? 'Sign In' : 'Create Account'}
        </h2>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-xl mb-4 text-sm text-center">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-500/20 border border-green-500/50 text-green-200 p-3 rounded-xl mb-4 text-sm text-center">
            {success}
          </div>
        )}

        <div className="space-y-4">
          {!isLogin && (
            <GlassInput 
              placeholder="Username" 
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          )}
          <GlassInput 
            type="email" 
            placeholder="Email Address" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <GlassInput 
            type="password" 
            placeholder="Password" 
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          {!isLogin && (
            <GlassInput 
              type="password" 
              placeholder="Confirm Password" 
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            />
          )}

          <GlassButton className="w-full mt-4" onClick={handleSubmit}>
            {isLogin ? 'Enter World' : 'Join Server'}
          </GlassButton>
        </div>

        <div className="mt-6 text-center">
          <button 
            onClick={() => { setIsLogin(!isLogin); setError(''); setSuccess(''); }}
            className="text-sm text-blue-300 hover:text-blue-200 underline decoration-blue-500/30"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </div>
      </GlassCard>
    </div>
  );
};