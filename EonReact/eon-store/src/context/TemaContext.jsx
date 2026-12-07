import React, { createContext, useState, useEffect } from 'react';

export const TemaContext = createContext();

export const TemaProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [isDarkMode]);

  const toggleTema = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <TemaContext.Provider value={{ isDarkMode, toggleTema }}>
      {children}
    </TemaContext.Provider>
  );
};