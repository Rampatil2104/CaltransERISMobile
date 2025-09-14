import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../lib/api';

export default function DetailsScreen({ route }: any) {
  const id = route.params?.id;
  const { data, isLoading, error } = useQuery({
    queryKey: ['assessment', id],
    queryFn: async () => (await api.get(`/AssessmentProfile/${id}`)).data
  });

  if (isLoading) return <View style={{padding:16}}><Text>Loading…</Text></View>;
  if (error) return <View style={{padding:16}}><Text>Error loading details.</Text></View>;

  const { profile, details, photos } = data;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{profile.Route} • PM {profile.PostMile}</Text>
      <Text>District: {profile.District}</Text>
      <Text>County: {profile.County}</Text>
      <Text>Date: {new Date(profile.Date).toLocaleString()}</Text>
      <Text style={{ marginTop: 12, fontWeight: 'bold' }}>Details rows: {details.length}</Text>
      <Text>Photos: {photos.length}</Text>
    </ScrollView>
  );
}
