import React from 'react';
import { View, Text, ActivityIndicator, ScrollView } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../lib/api';

export default function DetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;

  const q = useQuery({
    queryKey: ['assessment', id],
    enabled: !!id,
    queryFn: async () => {
      const r = await api.get(`/AssessmentProfile/${id}`);
      return r.data as { profile:any; details:any[]; photos:any[] };
    },
  });

  if (q.isLoading) return <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}><ActivityIndicator/></View>;
  if (q.isError) return <View style={{ padding:16 }}><Text>Error loading assessment</Text></View>;
  const { profile, details, photos } = q.data!;
  const d = details?.[0] || {};

  let incident = d.IncidentType;
  try { incident = JSON.parse(d.IncidentType || '[]').join(', '); } catch {}

  return (
    <ScrollView contentContainerStyle={{ padding:16, gap:8 }}>
      <Text style={{ fontWeight:'700', fontSize:16 }}>Assessment #{profile.AssessmentID}</Text>
      <Text>{profile.Route} • PM {profile.PostMile}</Text>
      <Text>{profile.County} (District {profile.District})</Text>
      {(profile.Latitude && profile.Longitude) ? <Text>GPS: {profile.Latitude}, {profile.Longitude}</Text> : null}

      <Text style={{ marginTop:12, fontWeight:'700' }}>Incident</Text>
      <Text>Type: {incident || '—'}</Text>

      <Text style={{ marginTop:12, fontWeight:'700' }}>Highway Status</Text>
      <Text>Open: {d.IsHighwayOpen ? 'Yes' : 'No'}</Text>
      <Text>Any lane closed: {d.IsLaneClosed ? 'Yes' : 'No'}</Text>
      <Text>Shoulder closed: {d.IsShoulderClosed ? 'Yes' : 'No'}</Text>
      <Text>Closed lanes: {d.ClosedLanes ?? 0}</Text>
      <Text>Opened lanes: {d.OpenedLanesCount ?? 0}</Text>

      <Text style={{ marginTop:12, fontWeight:'700' }}>Notes</Text>
      <Text>{d.Observations || '—'}</Text>

      <Text style={{ marginTop:12, fontWeight:'700' }}>Photos ({photos?.length || 0})</Text>
      {/* render thumbnails later */}
    </ScrollView>
  );
}
