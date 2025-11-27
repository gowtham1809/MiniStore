import React, { createContext, useEffect, useState } from "react";
import { getJSON, setJSON } from "../utils/storage";

type FavoriteItem = any;

type FavoritesContextType = {
  load: () => void;
  favorites: FavoriteItem[];
  addFavorite: (item: FavoriteItem) => void;
  removeFavorite: (id: any) => void;
};

export const FavoritesContext = createContext<FavoritesContextType>({
  load: () => {},
  favorites: [],
  addFavorite: () => {},
  removeFavorite: () => {},
});

export const FavoritesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  // Load saved favorites from storage
  const load = async () => {
    const data: any = await getJSON("favorites", []);
    if (data) setFavorites(data);
  };
  useEffect(() => {
    load();
  }, []);

  // Save favorites whenever updated
  const saveFavorites = async (newFav: FavoriteItem[]) => {
    setFavorites(newFav);

    await setJSON("favorites", newFav);
  };

  const addFavorite = (item: FavoriteItem) => {
    console.log("Adding to favorites:", item);
    saveFavorites([...favorites, item]);
  };

  const removeFavorite = (id: any) =>
    saveFavorites(favorites.filter((i: any) => i.id !== id));

  return (
    <FavoritesContext.Provider
      value={{ favorites, load, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
