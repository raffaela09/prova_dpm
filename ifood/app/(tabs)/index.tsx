import { View, Text, StyleSheet, ScrollView } from 'react-native';
import CardIfood from '@/components/CardIfood';
import Title from '@/components/Title';


export default function Tab() {
  return (
    <View style={styles.container}>
        <Title/>
        <ScrollView horizontal={true} style={styles.scrollView} showsHorizontalScrollIndicator={false}>
            <CardIfood 
            uri='https://play-lh.googleusercontent.com/BJvMRsrzi8JkC__GNhkhLeAiLw9FQghd-gRu0El0L3aLwOVlfKygYR-MNLNwf6IDDg' 
            title='Infinity Lanches'/>
            <CardIfood 
            uri='https://play-lh.googleusercontent.com/BJvMRsrzi8JkC__GNhkhLeAiLw9FQghd-gRu0El0L3aLwOVlfKygYR-MNLNwf6IDDg' 
            title='Infinity Lanches'/>
            <CardIfood 
            uri='https://play-lh.googleusercontent.com/BJvMRsrzi8JkC__GNhkhLeAiLw9FQghd-gRu0El0L3aLwOVlfKygYR-MNLNwf6IDDg' 
            title='Infinity Lanches'/>
            <CardIfood 
            uri='https://play-lh.googleusercontent.com/BJvMRsrzi8JkC__GNhkhLeAiLw9FQghd-gRu0El0L3aLwOVlfKygYR-MNLNwf6IDDg' 
            title='Infinity Lanches'/>
            <View style={{width:12}}></View>
        </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  },
  scrollView: {
    gap: 10,
    padding: 10,
    height: 200,
    paddingRight: 12
  },
 
});
