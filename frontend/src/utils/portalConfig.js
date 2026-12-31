import axios from 'axios';
import { API_BASE_URL } from '../services/apiConfig';
import { energyAxios } from '../services/energyApi';

export const DEFAULT_PORTAL_CONFIG = {
  summary_and_grid: {
    large_hydro_mw: 3061.0,
    amrut_mw: 15.81,
    lift_irrigation_mw: 0.0,
    textile_scheme_mw: 0.0,
    msw_fallback_mw: 59.79,
  },
  rooftop: {
    msedcl_mw: 7618.03,
    adani_mw: 757.77,
    tata_mw: 372.88,
    best_mw: 232.72,
  },
  offgrid: {
    meda_kusum_b_3hp: 149461,
    meda_kusum_b_5hp: 88989,
    meda_kusum_b_7_5hp: 26633,
    msedcl_kusum_b_3hp: 122376,
    msedcl_kusum_b_5hp: 80671,
    msedcl_kusum_b_7_5hp: 22644,
    msedcl_mtskpy_3hp: 206530,
    msedcl_mtskpy_5hp: 241732,
    msedcl_mtskpy_7_5hp: 64041,
  },
  login: {
    total_capacity_mw: 33291.9,
    solar_mw: 20477.42,
    grid_connected_mw: 20477.82,
    wind_mw: 6371.81,
    bagasse_mw: 2732.8,
    small_hydro_mw: 374.08,
    biomass_mw: 215.0,
    msw_mw: 59.79,
  },
};

export const PORTAL_CONFIG_UPDATED_EVENT = 'portal-config-updated';

export const computeLoginTotalCapacityMw = (config) => {
  const login = (config && config.login) || DEFAULT_PORTAL_CONFIG.login;
  const largeHydro = Number(config?.summary_and_grid?.large_hydro_mw) || 0;
  return (
    (Number(login.solar_mw) || 0) +
    (Number(login.wind_mw) || 0) +
    (Number(login.bagasse_mw) || 0) +
    (Number(login.small_hydro_mw) || 0) +
    largeHydro +
    (Number(login.biomass_mw) || 0) +
    (Number(login.msw_mw) || 0)
  );
};

export const mergePortalConfig = (raw) => {
  const result = {
    summary_and_grid: { ...DEFAULT_PORTAL_CONFIG.summary_and_grid },
    rooftop: { ...DEFAULT_PORTAL_CONFIG.rooftop },
    offgrid: { ...DEFAULT_PORTAL_CONFIG.offgrid },
    login: { ...DEFAULT_PORTAL_CONFIG.login },
  };
  if (raw && typeof raw === 'object') {
    Object.keys(DEFAULT_PORTAL_CONFIG).forEach((section) => {
      const incoming = raw[section];
      if (!incoming || typeof incoming !== 'object') return;
      const isInt = section === 'offgrid';
      Object.keys(DEFAULT_PORTAL_CONFIG[section]).forEach((field) => {
        if (incoming[field] === undefined || incoming[field] === null || incoming[field] === '') return;
        const num = Number(incoming[field]);
        if (Number.isFinite(num) && num >= 0) {
          result[section][field] = isInt ? Math.round(num) : Math.round(num * 100) / 100;
        }
      });
    });
  }

  result.login.total_capacity_mw = Math.round(computeLoginTotalCapacityMw(result) * 100) / 100;
  return result;
};

export const computeRooftopTotalMw = (config) => {
  const r = (config && config.rooftop) || DEFAULT_PORTAL_CONFIG.rooftop;
  return (
    (Number(r.msedcl_mw) || 0) +
    (Number(r.adani_mw) || 0) +
    (Number(r.tata_mw) || 0) +
    (Number(r.best_mw) || 0)
  );
};

export const computeOffGridTotals = (config) => {
  const o = (config && config.offgrid) || DEFAULT_PORTAL_CONFIG.offgrid;
  const meda3 = Number(o.meda_kusum_b_3hp) || 0;
  const meda5 = Number(o.meda_kusum_b_5hp) || 0;
  const meda7 = Number(o.meda_kusum_b_7_5hp) || 0;
  const msedclB3 = Number(o.msedcl_kusum_b_3hp) || 0;
  const msedclB5 = Number(o.msedcl_kusum_b_5hp) || 0;
  const msedclB7 = Number(o.msedcl_kusum_b_7_5hp) || 0;
  const mtskpy3 = Number(o.msedcl_mtskpy_3hp) || 0;
  const mtskpy5 = Number(o.msedcl_mtskpy_5hp) || 0;
  const mtskpy7 = Number(o.msedcl_mtskpy_7_5hp) || 0;

  const medaTotal = meda3 + meda5 + meda7;
  const msedclBTotal = msedclB3 + msedclB5 + msedclB7;
  const mtskpyTotal = mtskpy3 + mtskpy5 + mtskpy7;
  const totalPumps = medaTotal + msedclBTotal + mtskpyTotal;

  return {
    medaTotal,
    msedclBTotal,
    mtskpyTotal,
    totalPumps,
    ratings: {
      meda: [
        { hp: '3 HP', count: meda3, numericHp: 3 },
        { hp: '5 HP', count: meda5, numericHp: 5 },
        { hp: '7.5 HP', count: meda7, numericHp: 7.5 },
      ],
      msedclB: [
        { hp: '3 HP', count: msedclB3, numericHp: 3 },
        { hp: '5 HP', count: msedclB5, numericHp: 5 },
        { hp: '7.5 HP', count: msedclB7, numericHp: 7.5 },
      ],
      mtskpy: [
        { hp: '3 HP', count: mtskpy3, numericHp: 3 },
        { hp: '5 HP', count: mtskpy5, numericHp: 5 },
        { hp: '7.5 HP', count: mtskpy7, numericHp: 7.5 },
      ],
    },
  };
};

const CONFIG_TTL_MS = 20000;
let cachedConfig = null;
let cacheExpiresAt = 0;
let inFlightConfigReq = null;

export const invalidatePortalConfigCache = () => {
  cachedConfig = null;
  cacheExpiresAt = 0;
  inFlightConfigReq = null;
};

export const getPortalConfig = ({ force = false } = {}) => {
  if (!force && cachedConfig && Date.now() < cacheExpiresAt) {
    return Promise.resolve(cachedConfig);
  }
  if (!force && inFlightConfigReq) {
    return inFlightConfigReq;
  }

  inFlightConfigReq = axios
    .get(`${API_BASE_URL}/api/energy/portal-config/`)
    .then((res) => {
      const merged = mergePortalConfig(res.data?.config);
      cachedConfig = merged;
      cacheExpiresAt = Date.now() + CONFIG_TTL_MS;
      return merged;
    })
    .catch(() => cachedConfig || mergePortalConfig(DEFAULT_PORTAL_CONFIG))
    .finally(() => {
      inFlightConfigReq = null;
    });

  return inFlightConfigReq;
};

const broadcastPortalConfigUpdate = (merged) => {
  cachedConfig = merged;
  cacheExpiresAt = Date.now() + CONFIG_TTL_MS;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PORTAL_CONFIG_UPDATED_EVENT, { detail: merged }));
  }
};

export const unlockPortalConfigTab = async (password) => {
  const res = await energyAxios.post('/portal-config/unlock/', { password });
  return Boolean(res.data?.unlocked);
};

export const updatePortalConfig = async (payload, tabPassword) => {
  const res = await energyAxios.put('/portal-config/', payload, {
    headers: { 'X-Portal-Config-Password': tabPassword || '' },
  });
  const merged = mergePortalConfig(res.data?.config);
  broadcastPortalConfigUpdate(merged);
  return { ...res.data, config: merged };
};

export const resetPortalConfig = async (tabPassword) => {
  const res = await energyAxios.delete('/portal-config/', {
    headers: { 'X-Portal-Config-Password': tabPassword || '' },
  });
  const merged = mergePortalConfig(res.data?.config);
  broadcastPortalConfigUpdate(merged);
  return { ...res.data, config: merged };
};
