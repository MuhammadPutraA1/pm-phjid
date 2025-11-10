import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import { Images } from '../../assets/images';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <Image
          source={Images.profile}
          style={styles.profileImage}
        />
        <View style={styles.profileText}>
          <Text style={styles.name}>M.Putra Alamsyah</Text>
          <Text style={styles.classText}>XI RPL 5</Text>
          <Text style={styles.bio}>asa mitaka simp</Text>
        </View>
      </View>

      
      <View style={styles.gfSection}>
        <Text style={styles.gfTitle}>My GF</Text>
        <View style={styles.gfList}>
    {[{ image: Images.gf1, name: 'Yoru' },
    { image: Images.gf2, name: 'Reze' },
    { image: Images.gf3, name: 'Lil.D' },
    { image: Images.gf4, name: 'makima' },].map((item, index) => (
    <View key={index} style={styles.gfItem}>
       <Image source={item.image} style={styles.gfImage} />
      <Text style={styles.gfName}>{item.name}</Text>
      
    </View>
  ))}
</View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileSection: {
    backgroundColor: 'grey',
    paddingHorizontal: 30,
    paddingVertical: 30,
    flexDirection: 'row',
  },
  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
    marginRight: 30,
  },
  profileText: {

  },
  name: {
    fontSize: 22,
    fontWeight: '600',
    color: 'white',
  },
  classText: {
    fontSize: 16,
    color: 'white',
    marginTop: 2,
  },
  bio: {
    fontSize: 14,
    color: '#222',
    marginTop: 10,
  },
  gfSection: {
    padding: 20,
  },
  gfTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
    color: '#000',
  },
  gfList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  gfItem: {
    alignItems: 'center',
  },
  gfImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#ff5f5f',
    marginBottom: 5,
  },
  gfName: {
    fontSize: 13,
    color: '#000',
  },
});
