// src/store/areas.js
import { loadAreas, saveAreas } from '../utils/storage.js';

let _areas = loadAreas();

export const AreasStore = {
  list() { return _areas; },
  add(area) {
    _areas = [area, ..._areas];
    saveAreas(_areas);
    return _areas;
  },
  remove(id) {
    _areas = _areas.filter(a => a.id !== id);
    saveAreas(_areas);
    return _areas;
  },
  update(id, patch) {
    _areas = _areas.map(a => a.id === id ? { ...a, ...patch } : a);
    saveAreas(_areas);
    return _areas;
  }
};
