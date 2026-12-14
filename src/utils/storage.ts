import { QRHistoryItem } from '../types';

const STORAGE_KEY = 'instant_qr_history_v1';
const MAX_HISTORY_ITEMS = 25;

export function getSavedHistory(): QRHistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to load history from localStorage', e);
    return [];
  }
}

export function saveHistoryItem(item: Omit<QRHistoryItem, 'id' | 'createdAt'>): QRHistoryItem[] {
  try {
    const current = getSavedHistory();
    // Check if the URL is already the most recent
    const filtered = current.filter((h) => h.url !== item.url);

    const newItem: QRHistoryItem = {
      ...item,
      id: 'qr_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      createdAt: Date.now(),
    };

    const updated = [newItem, ...filtered].slice(0, MAX_HISTORY_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to save to localStorage', e);
    return getSavedHistory();
  }
}

export function deleteHistoryItem(id: string): QRHistoryItem[] {
  try {
    const current = getSavedHistory();
    const updated = current.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to delete history item', e);
    return getSavedHistory();
  }
}

export function clearAllHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear history', e);
  }
}
