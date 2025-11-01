const KEY = 'adminpro:areas'
export function loadAreas(){ try { return JSON.parse(localStorage.getItem(KEY)) ?? [] } catch { return [] } }
export function saveAreas(list){ localStorage.setItem(KEY, JSON.stringify(list)) }