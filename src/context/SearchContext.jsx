import React, { createContext, useContext, useState } from 'react';

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
    const [globalSearchTerm, setGlobalSearchTerm] = useState('');

    return (
        <SearchContext.Provider value={{ globalSearchTerm, setGlobalSearchTerm }}>
            {children}
        </SearchContext.Provider>
    );
};

export const useSearch = () => useContext(SearchContext);
