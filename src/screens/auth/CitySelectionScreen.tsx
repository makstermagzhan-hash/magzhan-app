import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { fetchCities, CityInfo } from '../../services/api';

interface Props {
  type: 'from' | 'to';
  transport?: 'plane' | 'train' | 'bus';
  currentSelection: string;
  onSelect: (city: string) => void;
  onBack: () => void;
}

export default function CitySelectionScreen({
  type,
  transport = 'plane',
  currentSelection,
  onSelect,
  onBack,
}: Props) {
  const [search, setSearch] = useState('');
  const [cities, setCities] = useState<CityInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetchCities(transport)
      .then((data) => {
        if (active) {
          setCities(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setCities([]);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [transport]);

  const filteredCities = cities.filter(
    (c) =>
      c.name.toLowerCase().includes(search.trim().toLowerCase()) ||
      c.code.toLowerCase().includes(search.trim().toLowerCase())
  );

  const screenSubtitle =
    transport === 'plane'
      ? 'Тек әуежайы бар қалалар'
      : transport === 'train'
      ? 'Теміржол станциясы бар қалалар'
      : 'Барлық қалалар мен бағыттар';

  const placeholderText =
    transport === 'plane'
      ? 'Әуежайы бар қала немесе IATA код (ALA, NQZ)...'
      : transport === 'train'
      ? 'Теміржол станциясы бар қала...'
      : 'Қала немесе елді мекенді іздеу...';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="close" size={26} color="#111827" />
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.headerTitle}>
            {type === 'from' ? 'Жөнелу қаласы' : 'Келу қаласы'}
          </Text>
          <Text style={styles.headerSub}>{screenSubtitle}</Text>
        </View>
        <View style={{ width: 26 }} />
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          style={styles.input}
          placeholder={placeholderText}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#FF4500" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={filteredCities}
          keyExtractor={(item, index) => `${transport}-${item.code}-${item.name}-${index}`}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Қала табылмады</Text>
          }
          renderItem={({ item }) => {
            const isSelected = item.name === currentSelection;
            const modeLabel =
              transport === 'plane'
                ? `Әуежай • ${item.region}`
                : transport === 'train'
                ? `Теміржол станциясы • ${item.region}`
                : `Автобус • ${item.region}`;

            return (
              <TouchableOpacity
                style={[styles.cityItem, isSelected && styles.selectedCityItem]}
                onPress={() => onSelect(item.name)}
              >
                <View style={styles.cityRow}>
                  <Ionicons
                    name={
                      transport === 'plane'
                        ? 'airplane-outline'
                        : transport === 'train'
                        ? 'train-outline'
                        : 'bus-outline'
                    }
                    size={20}
                    color={isSelected ? '#FF4500' : '#6B7280'}
                  />
                  <View style={{ marginLeft: 12 }}>
                    <Text style={[styles.cityName, isSelected && styles.selectedCityName]}>
                      {item.name}
                    </Text>
                    <Text style={styles.regionText}>{modeLabel}</Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={styles.iataCode}>{item.code}</Text>
                  {isSelected && (
                    <Ionicons
                      name="checkmark"
                      size={20}
                      color="#FF4500"
                      style={{ marginLeft: 8 }}
                    />
                  )}
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', padding: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
  headerSub: { fontSize: 12, color: '#6B7280', marginTop: 2, fontWeight: '600' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 20,
  },
  searchIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 16, color: '#111827', padding: 0 },
  cityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  selectedCityItem: { borderBottomColor: '#FF4500' },
  cityRow: { flexDirection: 'row', alignItems: 'center' },
  cityName: { fontSize: 16, color: '#374151', fontWeight: '600' },
  regionText: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },
  iataCode: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6B7280',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  selectedCityName: { color: '#FF4500', fontWeight: '700' },
  emptyText: { textAlign: 'center', color: '#9CA3AF', marginTop: 30, fontSize: 15 },
});