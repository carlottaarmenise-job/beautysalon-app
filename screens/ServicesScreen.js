import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ServicesScreen({ navigation }) {
  const services = [
    { id: 1, name: 'Haircut', price: '$35', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=300' },
    { id: 2, name: 'Hair Color', price: '$65', image: 'https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?w=300' },
    { id: 3, name: 'Nails', price: '$25', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=300' },
    { id: 4, name: 'Make Up', price: '$45', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=300' },
    { id: 5, name: 'Face Cleanup', price: '$40', image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=300' },
    { id: 6, name: 'Spa', price: '$85', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=300' },
  ];

  const promoService = {
    name: 'FACIAL CLEANING',
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600',
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose Service</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.promoContainer}>
          <Image source={{ uri: promoService.image }} style={styles.promoImage} />
          <View style={styles.promoOverlay}>
            <Text style={styles.promoDiscount}>{promoService.discount}</Text>
            <Text style={styles.promoName}>{promoService.name}</Text>
          </View>
        </View>

        <View style={styles.servicesGrid}>
          {services.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={styles.serviceCard}
              onPress={() => navigation.navigate('Booking', { service: service.name })}
            >
              <Image source={{ uri: service.image }} style={styles.serviceCardImage} />
              <View style={styles.serviceCardOverlay}>
                <Text style={styles.serviceCardName}>{service.name}</Text>
              </View>
            </TouchableOpacity>
          ))}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: 'white',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  content: {
    flex: 1,
  },
  promoContainer: {
    margin: 20,
    borderRadius: 15,
    overflow: 'hidden',
    height: 180,
  },
  promoImage: {
    width: '100%',
    height: '100%',
  },
  promoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    paddingLeft: 20,
  },
  promoDiscount: {
    color: 'white',
    fontSize: 32,
    fontWeight: '700',
  },
  promoName: {
    color: 'white',
    fontSize: 16,
    marginTop: 5,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
  },
  serviceCard: {
    width: '48%',
    height: 150,
    margin: '1%',
    borderRadius: 15,
    overflow: 'hidden',
  },
  serviceCardImage: {
    width: '100%',
    height: '100%',
  },
  serviceCardOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
  },
  serviceCardName: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
