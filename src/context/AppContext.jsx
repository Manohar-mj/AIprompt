import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [images, setImages] = useState([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Admin credentials
  const ADMIN_USERNAME = 'mjdev';
  const ADMIN_PASSWORD = 'Mjdev@2338';

  // Load images from localStorage on mount
  useEffect(() => {
    const storedImages = localStorage.getItem('ai-prompt-images');
    console.log('Loading from localStorage:', storedImages);
    if (storedImages) {
      try {
        const parsed = JSON.parse(storedImages);
        console.log('Parsed images:', parsed);
        setImages(parsed);
      } catch (e) {
        console.error('Failed to parse stored images:', e);
      }
    }

    const adminSession = sessionStorage.getItem('admin-logged-in');
    if (adminSession === 'true') {
      setIsAdminLoggedIn(true);
    }

    setIsInitialized(true);
  }, []);

  // Save images to localStorage whenever they change (but not on initial mount)
  useEffect(() => {
    if (isInitialized) {
      console.log('Saving to localStorage:', images);
      localStorage.setItem('ai-prompt-images', JSON.stringify(images));
    }
  }, [images, isInitialized]);

  const login = (username, password) => {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setIsAdminLoggedIn(true);
      sessionStorage.setItem('admin-logged-in', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdminLoggedIn(false);
    sessionStorage.removeItem('admin-logged-in');
  };

  const addImage = (imageData) => {
    const newImage = {
      id: Date.now(),
      url: imageData.url,
      prompt: imageData.prompt,
      date: new Date().toISOString(),
    };
    setImages((prev) => [newImage, ...prev]);
  };

  const deleteImage = (id) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const value = {
    images,
    isAdminLoggedIn,
    login,
    logout,
    addImage,
    deleteImage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
