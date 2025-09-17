import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAssessmentForm } from '../state/AssessmentFormContext';
import { Section, CheckRow } from '../components/ui';
import type { AssessmentFormData } from '../state/AssessmentFormContext';

/** Only the fields this screen edits */
type FollowUpP2Patch = Pick<
  AssessmentFormData,
  | 'IsReconstructSlopeWithGeosynthetics'
  | 'IsRepairCulvertOrDrainagePipe'
  | 'IsInstallErosionControlByLandscape'
  | 'IsSurveySiteByDistrictSurvey'
  | 'IsPerformGeologicalMapping'
  | 'IsPerformSubsurfaceExploration'
  | 'IsPerformDetailedDesignAndPlans'
>;

export default function FollowUpActionsP2() {
  const nav = useNavigation<any>();
  const { data, setData } = useAssessmentForm();

  const [state, setState] = useState<FollowUpP2Patch>({
    IsReconstructSlopeWithGeosynthetics: !!(data as any).IsReconstructSlopeWithGeosynthetics,
    IsRepairCulvertOrDrainagePipe:       !!(data as any).IsRepairCulvertOrDrainagePipe,
    IsInstallErosionControlByLandscape:  !!(data as any).IsInstallErosionControlByLandscape,
    IsSurveySiteByDistrictSurvey:        !!(data as any).IsSurveySiteByDistrictSurvey,
    IsPerformGeologicalMapping:          !!(data as any).IsPerformGeologicalMapping,
    IsPerformSubsurfaceExploration:      !!(data as any).IsPerformSubsurfaceExploration,
    IsPerformDetailedDesignAndPlans:     !!(data as any).IsPerformDetailedDesignAndPlans,
  });

  const toggle = (k: keyof FollowUpP2Patch) =>
    setState(prev => ({ ...prev, [k]: !prev[k] } as FollowUpP2Patch));

  // merge patch into context before navigating
   const commit = () => setData({ ...data, ...state });

  const back = () => { commit(); nav.goBack(); };
  const next = () => { commit(); nav.navigate('NotesSubmit'); };

  const addPhoto = () => { commit(); nav.navigate('Photos', { section: 'FollowUpActionsP2' }); };

  return (
    <View style={S.wrap}>
      <Section title="Recommended Follow-up Actions (P2)" />

      <CheckRow
        label="Reconstruct slope with geosynthetics"
        value={state.IsReconstructSlopeWithGeosynthetics}
        onChange={() => toggle('IsReconstructSlopeWithGeosynthetics')}
      />
      <CheckRow
        label="Repair culvert/drainage pipe"
        value={state.IsRepairCulvertOrDrainagePipe}
        onChange={() => toggle('IsRepairCulvertOrDrainagePipe')}
      />
      <CheckRow
        label="Install erosion control — by Dist. Landscape"
        value={state.IsInstallErosionControlByLandscape}
        onChange={() => toggle('IsInstallErosionControlByLandscape')}
      />
      <CheckRow
        label="Survey the site — by Dist. Survey"
        value={state.IsSurveySiteByDistrictSurvey}
        onChange={() => toggle('IsSurveySiteByDistrictSurvey')}
      />
      <CheckRow
        label="Perform geological mapping"
        value={state.IsPerformGeologicalMapping}
        onChange={() => toggle('IsPerformGeologicalMapping')}
      />
      <CheckRow
        label="Perform subsurface exploration"
        value={state.IsPerformSubsurfaceExploration}
        onChange={() => toggle('IsPerformSubsurfaceExploration')}
      />
      <CheckRow
        label="Perform detailed design & produce plans"
        value={state.IsPerformDetailedDesignAndPlans}
        onChange={() => toggle('IsPerformDetailedDesignAndPlans')}
      />

      <TouchableOpacity style={S.btnGhost} onPress={addPhoto}>
        <Text style={S.btnGhostText}>ADD PHOTO</Text>
      </TouchableOpacity>

      <View style={S.rowBtns}>
        <TouchableOpacity style={S.btn} onPress={back}><Text>Back</Text></TouchableOpacity>
        <TouchableOpacity style={[S.btn, S.btnPrimary]} onPress={next}>
          <Text style={S.btnPrimaryText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const S = StyleSheet.create({
  wrap: { flex: 1, padding: 16, backgroundColor: '#fff' },
  rowBtns: { flexDirection: 'row', gap: 12, marginTop: 12 },
  btn: { flex: 1, height: 44, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#e5e7eb' },
  btnPrimary: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  btnPrimaryText: { color: '#fff', fontWeight: '600' },
  btnGhost: { marginTop: 12, height: 44, borderRadius: 8, borderWidth: 1, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  btnGhostText: { fontWeight: '600' },
});
