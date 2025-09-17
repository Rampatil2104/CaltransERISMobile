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

  // Inspector / project (General Info part 2)
  InspectorLastName?: string;
  InspectorFirstName?: string;
  InspectorSNumber?: string; // keep as string so leading zeros aren’t lost
  ProjectID?: string;

DistrictContactLastName?: string;
  DistrictContactFirstName?: string;
  DistrictContactSNumber?: string;
  DistrictContactPhone?: string;
  DistrictContactCellPhone?: string;
  // Highway Status
  IsHighwayOpen?: boolean;
  IsLaneClosed?: boolean;
  IsShoulderClosed?: boolean;
  ClosedLanes?: number;
    // NEW
  IsOneWayClosed?: boolean;
  IsTwoWayClosed?: boolean;
  // Incident Type
  IncidentType?: string[];

  // Pavement / Ground Status
  HasPavementGroundCracks?: boolean;
CrackLengthFt?: number | string;
HorizontalDispIn?: number | string;
VerticalDispIn?: number | string;
CrackDepthIn?: number | string;
SettlementIn?: number | string;
BulgeIn?: number | string;
IndentedByRocks?: boolean;
  // Material
  // Material (PDF)
  IsRock?: boolean;
  IsBedding?: boolean;
  IsJoints?: boolean;
  IsFractures?: boolean;
  IsSoil?: boolean;

  ClayPercent?: number;   // %
  SiltPercent?: number;   // %
  SandPercent?: number;   // %
  GravelPercent?: number; // %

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
  TreesCoveragePct?: number; // %
   ShrubsCoveragePct?: number;
  GroundcoverCoveragePct?: number;
  IsSeep?: boolean;
  IsSpring?: boolean;
  // Actions
  ImmediateActionsP1?: string[];
  ImmediateActionsP2?: string[];
  FollowUpActionsP1?: string[];
  FollowUpActionsP2?: string[];
Distribution?: 'Advancing' | 'Retrogressing' | 'Enlarging' | 'Widening' | 'Moving' | 'Confined';
  // Notes
  Observations?: string;
  // Follow-up (P1)
OpenHighwayTrafficFU?: boolean;
OpenHighwayShoulderFU?: boolean;
DewaterWithHorizontalDrainsFU?: boolean;
ConstructTemporaryShoringFU?: boolean;
ButtressToeFU?: boolean;
PlaceRockSlopeProtectionFU?: boolean;
RoutineVisualMonitorFU?: boolean;
ReconstructSlopeOriginalFU?: boolean;
FollowUpCount?: number;
  // Follow-up Actions (P2)
IsReconstructSlopeWithGeosynthetics?: boolean;
IsRepairCulvertOrDrainagePipe?: boolean;
IsInstallErosionControlByLandscape?: boolean;
IsSurveySiteByDistrictSurvey?: boolean;
IsPerformGeologicalMapping?: boolean;
IsPerformSubsurfaceExploration?: boolean;
IsPerformDetailedDesignAndPlans?: boolean;
};
export type AssessmentFormData = {
  // Water/Drainage
  CloggedInlet?: boolean;
  CompromisedDrains?: boolean;
  SurfaceRunoff?: boolean;
  TorrentSurgeFlood?: boolean;
  ImpactedAdjacentUtilities?: boolean;
  ImpactedAdjacentProperties?: boolean;
  ImpactedAdjacentStructures?: boolean;

  // Follow-up Actions P2
  IsReconstructSlopeWithGeosynthetics?: boolean;
  IsRepairCulvertOrDrainagePipe?: boolean;
  IsInstallErosionControlByLandscape?: boolean;
  IsSurveySiteByDistrictSurvey?: boolean;
  IsPerformGeologicalMapping?: boolean;
  IsPerformSubsurfaceExploration?: boolean;
  IsPerformDetailedDesignAndPlans?: boolean;

  // (You can keep adding other fields as the app grows…)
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
