import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';
import { Ionicons, MaterialIcons, Entypo } from '@expo/vector-icons';

export default function Profile({ route }) {
  const { user } = route.params;

  const fullAddress = `${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state}, ${user.location.country}`;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: user.picture.large }} style={styles.avatar} />
        <Text style={styles.fullName}>
          {user.name.title} {user.name.first} {user.name.last}
        </Text>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="person" size={16} color="#666" />
          <Text style={styles.sectionTitle}>About</Text>
        </View>
        <Text style={styles.detail}>Age: {user.dob.age}</Text>
        <Text style={styles.detail}>Birthday: {user.dob.date}</Text>
        <Text style={styles.detail}>Gender: {user.gender}</Text>
        <Text style={styles.detail}>Address: {fullAddress}</Text>
      </View>

      {/* Contact Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialIcons name="email" size={16} color="#666" />
          <Text style={styles.sectionTitle}>Contact</Text>
        </View>
        <Text style={styles.detail}>Email: {user.email}</Text>
        <Text style={styles.detail}>Phone: {user.phone}</Text>
        <Text style={styles.detail}>Cell: {user.cell}</Text>
      </View>

      {/* Other Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Entypo name="dots-three-horizontal" size={16} color="#666" />
          <Text style={styles.sectionTitle}>Other</Text>
        </View>
        <Text style={styles.detail}>Date registered: {user.registered.date}</Text>
        <Text style={styles.detail}>Username: {user.login.username}</Text>
        <Text style={styles.detail}>Nationality: {user.nat}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  fullName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 6,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 15,
    color: '#666',
    marginLeft: 8,
  },
  detail: {
    fontSize: 13,
    color: '#222',
    marginBottom: 4,
    lineHeight: 18,
  },
});