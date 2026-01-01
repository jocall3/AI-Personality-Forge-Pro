
import { useState, useEffect, useCallback } from 'react';
import { AdvancedSystemPrompt } from '../types';
import { DEFAULT_PERSONALITY } from '../constants';

const STORAGE_KEY = 'ai_forge_personalities';

export function useForgeState() {
  const [personalities, setPersonalities] = useState<AdvancedSystemPrompt[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPersonalities(parsed);
        if (parsed.length > 0) setActiveId(parsed[0].id);
      } catch (e) {
        console.error("Failed to load personalities", e);
      }
    } else {
      const initial = { ...DEFAULT_PERSONALITY, id: '1', name: 'Standard Assistant', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      setPersonalities([initial]);
      setActiveId('1');
    }
  }, []);

  useEffect(() => {
    if (personalities.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(personalities));
    }
  }, [personalities]);

  const updatePersonality = useCallback((id: string, data: Partial<AdvancedSystemPrompt>) => {
    setPersonalities(prev => prev.map(p => p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p));
  }, []);

  const addPersonality = useCallback(() => {
    const newId = Date.now().toString();
    const newP = { ...DEFAULT_PERSONALITY, id: newId, name: 'New Persona', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    setPersonalities(prev => [...prev, newP]);
    setActiveId(newId);
  }, []);

  const deletePersonality = useCallback((id: string) => {
    setPersonalities(prev => {
      const filtered = prev.filter(p => p.id !== id);
      if (activeId === id && filtered.length > 0) setActiveId(filtered[0].id);
      else if (filtered.length === 0) setActiveId(null);
      return filtered;
    });
  }, [activeId]);

  return {
    personalities,
    activeId,
    setActiveId,
    updatePersonality,
    addPersonality,
    deletePersonality,
    activePersonality: personalities.find(p => p.id === activeId)
  };
}
