import React, { createContext, useContext, useState } from 'react';
import { ImageSourcePropType } from 'react-native';

interface ViewedContextProps {
  viewed: ImageSourcePropType[];
  addViewed: (card: ImageSourcePropType) => void;
  isViewed: (card: ImageSourcePropType) => boolean;
}

const ViewedContext = createContext<ViewedContextProps | undefined>(undefined);

export const ViewedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewed, setViewed] = useState<ImageSourcePropType[]>([]);

  const addViewed = (card: ImageSourcePropType) => {
    setViewed((prev) => {
      if (!prev.includes(card)) {
        return [...prev, card];
      }
      return prev;
    });
  };

  const isViewed = (card: ImageSourcePropType) => viewed.includes(card);

  return (
    <ViewedContext.Provider value={{ viewed, addViewed, isViewed }}>
      {children}
    </ViewedContext.Provider>
  );
};

export function useViewed() {
  const context = useContext(ViewedContext);
  if (!context) {
    throw new Error('useViewed must be used within a ViewedProvider');
  }
  return context;
}
