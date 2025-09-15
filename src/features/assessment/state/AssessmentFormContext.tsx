import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
export type AssessmentForm = {
  // General Info
  Date?: string;                 // display only
  DateReported?: string;         // display only
  RecorderName?: string;
  District?: string;
  County?: string;
  Route?: string;
  PostMile?: number | string;
  Latitude?: string;
  Longitude?: string;

  // Highway Status
  IsHighwayOpen?: boolean;
  IsLaneClosed?: boolean;
  IsShoulderClosed?: boolean;
  ClosedLanes?: number;
  OpenedLanesCount?: number;

  // Incident Type
  IncidentType?: string[];

  // Pavement / Ground Status
  PavementDistress?: boolean;
  GroundCracks?: boolean;
  Sinkhole?: boolean;
  ShoulderDamage?: boolean;

  // Material
  MaterialList?: string[];

  // Vegetation / Water content
  VegetationOnSlope?: boolean;
  IsDry?: boolean;
  IsMoist?: boolean;
  IsWet?: boolean;

  // Water / Drainage
  IsFlowingWater?: boolean;
  DitchBlocked?: boolean;
  CulvertBlocked?: boolean;

  // Measurements
  RoadwayEncroachedLength?: number;
  RoadwayEncroachedWidth?: number;

  // Actions
  ImmediateActionsP1?: string[];
  ImmediateActionsP2?: string[];
  FollowUpActionsP1?: string[];
  FollowUpActionsP2?: string[];

  // Notes
  Observations?: string;
  
};

type Ctx = {
  data: AssessmentForm;
  setData: (patch: Partial<AssessmentForm>) => void;
  reset: () => void;
  // draft helpers
  loadDraft: () => Promise<boolean>;
  clearDraft: () => Promise<void>;
  saveDraftNow: () => Promise<void>;
  // defaults (optional “save for future reports”)
  loadDefaults: () => Promise<void>;
  applyDefaults: (d: Partial<AssessmentForm>) => Promise<void>;
};

const DRAFT_KEY = '@eris/draft';
const DEFAULTS_KEY = '@eris/defaults';

const AssessmentFormContext = createContext<Ctx | null>(null);

export function AssessmentFormProvider({ children }: { children: React.ReactNode }) {
  const [data, setDataState] = useState<AssessmentForm>({});
  const saveTimer = useRef<any>(null);

  const setData = useCallback((patch: Partial<AssessmentForm>) => {
    setDataState(prev => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => {
    setDataState({});
  }, []);

  // ---- Draft helpers ----
  const saveDraftNow = useCallback(async () => {
    try { await AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(data)); } catch {}
  }, [data]);

  // Autosave with a small debounce on every data change
  useEffect(() => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(data)).catch(() => {});
    }, 300);
    return () => clearTimeout(saveTimer.current);
  }, [data]);

  const loadDraft = useCallback(async () => {
    try {
      const str = await AsyncStorage.getItem(DRAFT_KEY);
      if (!str) return false;
      const parsed = JSON.parse(str || '{}');
      setDataState(parsed || {});
      return true;
    } catch { return false; }
  }, []);

  const clearDraft = useCallback(async () => {
    try { await AsyncStorage.removeItem(DRAFT_KEY); } catch {}
  }, []);

  // ---- Defaults (“save for future reports”) ----
  const loadDefaults = useCallback(async () => {
    try {
      const str = await AsyncStorage.getItem(DEFAULTS_KEY);
      if (str) setDataState(prev => ({ ...JSON.parse(str), ...prev }));
    } catch {}
  }, []);

  const applyDefaults = useCallback(async (d: Partial<AssessmentForm>) => {
    try { await AsyncStorage.setItem(DEFAULTS_KEY, JSON.stringify(d)); } catch {}
  }, []);

  return (
    <AssessmentFormContext.Provider
      value={{ data, setData, reset, loadDraft, clearDraft, saveDraftNow, loadDefaults, applyDefaults }}
    >
      {children}
    </AssessmentFormContext.Provider>
  );
}

export function useAssessmentForm() {
  const ctx = useContext(AssessmentFormContext);
  if (!ctx) throw new Error('useAssessmentForm must be used inside AssessmentFormProvider');
  return ctx;
}
