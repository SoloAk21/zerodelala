import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { SavedPropertiesProvider } from './context/SavedPropertiesContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import Header from './components/Header';
import NavigationBar from './components/NavigationBar';
import Home from './components/Home';
import MapView from './components/MapView';
import PostAd from './components/PostAd';
import SavedPropertiesView from './components/SavedPropertiesView';
import Profile from './components/Profile';
import PaymentSuccess from './components/PaymentSuccess';

export default function App() {
  useEffect(() => {
    // Initialize Telegram Mini-App API if running inside Telegram
    window.Telegram?.WebApp?.ready();
    window.Telegram?.WebApp?.expand();
  }, []);

  return (
    <ThemeProvider>
      <NotificationProvider>
        <LanguageProvider>
          <SavedPropertiesProvider>
            <BrowserRouter>
              <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-roboto transition-colors duration-200">
                <Header />

                <main className="flex-1 overflow-y-auto">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/map" element={<MapView />} />
                    <Route path="/post-ad" element={<PostAd />} />
                    <Route path="/saved" element={<SavedPropertiesView />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/payment-success" element={<PaymentSuccess />} />
                  </Routes>
                </main>

                <NavigationBar />
              </div>
            </BrowserRouter>
          </SavedPropertiesProvider>
        </LanguageProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

