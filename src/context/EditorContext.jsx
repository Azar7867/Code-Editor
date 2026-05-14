import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const EditorContext = createContext();

export const EditorProvider = ({ children }) => {
  const [tabs, setTabs] = useLocalStorage('codeforge-tabs', [
    { id: crypto.randomUUID(), name: 'Untitled', language: 'txt', content: '', output: '', isDirty: false, lastSaved: null }
  ]);
  const [activeTabId, setActiveTabId] = useLocalStorage('codeforge-active-tab', tabs[0]?.id);

  // Ensure there's always at least one tab
  useEffect(() => {
    if (!tabs || tabs.length === 0) {
      const newTab = { id: crypto.randomUUID(), name: 'Untitled', language: 'txt', content: '', output: '', isDirty: false, lastSaved: null };
      setTabs([newTab]);
      setActiveTabId(newTab.id);
    } else if (!tabs.find(t => t.id === activeTabId)) {
      setActiveTabId(tabs[0].id);
    }
  }, [tabs, activeTabId, setTabs, setActiveTabId]);

  const addTab = () => {
    if (tabs.length >= 8) return;
    const newTab = { id: crypto.randomUUID(), name: 'Untitled', language: 'txt', content: '', output: '', isDirty: false, lastSaved: null };
    setTabs([...tabs, newTab]);
    setActiveTabId(newTab.id);
  };

  const removeTab = (id) => {
    const newTabs = tabs.filter(t => t.id !== id);
    if (newTabs.length === 0) {
      const newTab = { id: crypto.randomUUID(), name: 'Untitled', language: 'txt', content: '', output: '', isDirty: false, lastSaved: null };
      setTabs([newTab]);
      setActiveTabId(newTab.id);
    } else {
      setTabs(newTabs);
      if (activeTabId === id) {
        setActiveTabId(newTabs[newTabs.length - 1].id);
      }
    }
  };

  const renameTab = (id, name) => {
    setTabs(tabs.map(t => t.id === id ? { ...t, name } : t));
  };

  const updateTab = (id, updates) => {
    setTabs(tabs.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const duplicateTab = (id) => {
    if (tabs.length >= 8) return;
    const tabToDuplicate = tabs.find(t => t.id === id);
    if (!tabToDuplicate) return;
    const newTab = { ...tabToDuplicate, id: crypto.randomUUID(), name: `${tabToDuplicate.name} (Copy)` };
    setTabs([...tabs, newTab]);
    setActiveTabId(newTab.id);
  };

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];

  return (
    <EditorContext.Provider value={{
      tabs, activeTabId, setActiveTabId, activeTab,
      addTab, removeTab, renameTab, updateTab, duplicateTab
    }}>
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => useContext(EditorContext);
