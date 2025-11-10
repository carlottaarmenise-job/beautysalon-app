import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const topServices = [
    { id: 1, name: 'Haircut', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=300' },
    { id: 2, name: 'Nails', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=300' },
    { id: 3, name: 'Hair Color', image: 'https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?w=300' },
  ];

  const specialists = [
    { id: 1, name: 'Marina Smith', role: 'Makeup Artist', rating: 5, reviews: 42, image: 'https://randomuser.me/api/portraits/women/1.jpg' },
    { id: 2, name: 'Sofia Garcia', role: 'Hairdresser', rating: 5, reviews: 38, image: 'https://randomuser.me/api/portraits/women/2.jpg' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.userInfo}>
            <Image
              source={{ uri: 'https://randomuser.me/api/portraits/women/3.jpg' }}
              style={styles.userAvatar}
            />
            <View>
              <Text style={styles.greeting}>Hi, Anna S.!</Text>
              <Text style={styles.subGreeting}>Welcome to Beauty Salon</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Ionicons name="bag-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#ccc"
          />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Services</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.servicesList}>
            {topServices.map((service) => (
              <TouchableOpacity
                key={service.id}
                style={styles.serviceCard}
                onPress={() => navigation.navigate('Booking', { service: service.name })}
              >
                <Image source={{ uri: service.image }} style={styles.serviceImage} />
                <Text style={styles.serviceName}>{service.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Best Specialists</Text>
          {specialists.map((specialist) => (
            <TouchableOpacity key={specialist.id} style={styles.specialistCard}>
              <Image source={{ uri: specialist.image }} style={styles.specialistImage} />
              <View style={styles.specialistInfo}>
                <Text style={styles.specialistName}>{specialist.name}</Text>
                <Text style={styles.specialistRole}>{specialist.role}</Text>
                <View style={styles.ratingContainer}>
                  {[...Array(5)].map((_, i) => (
                    <Ionicons key={i} name="star" size={14} color="#FFD700" />
                  ))}
                  <Text style={styles.reviewCount}>{specialist.reviews} Reviews</Text>
                </View>
              </View>
              <Ionicons name="heart-outline" size={24} color="#E91E8C" />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>New Offers</Text>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=600' }}
            style={styles.offerImage}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#E91E8C',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  greeting: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  subGreeting: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  servicesList: {
    marginBottom: 10,
  },
  serviceCard: {
    marginRight: 15,
    width: 120,
  },
  serviceImage: {
    width: 120,
    height: 100,
    borderRadius: 15,
  },
  serviceName: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  specialistCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
  },
  specialistImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  specialistInfo: {
    flex: 1,
    marginLeft: 15,
  },
  specialistName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  specialistRole: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  reviewCount: {
    marginLeft: 5,
    fontSize: 12,
    color: '#666',
  },
  offerImage: {
    width: '100%',
    height: 150,
    borderRadius: 15,
  },
});
