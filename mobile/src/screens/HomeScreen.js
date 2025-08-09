// mobile/src/screens/HomeScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Button, TextInput } from 'react-native';
// Importez vos composants custom React Native si vous en créez (ex: AdCard, SearchBar)

function HomeScreen({ navigation }) {
  const [annonces, setAnnonces] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // Pour la recherche simple

  useEffect(() => {
    // Appel API pour récupérer les annonces (même logique que pour le web)
    console.log("Chargement des annonces pour mobile...");
    setAnnonces([
      { id: 1, titre: 'Vélo de Montagne', description: 'Très bon état.', prix: 350, categorie: 'Sport' },
      { id: 2, titre: 'Appartement T3', description: 'Proche centre-ville.', prix: 120000, categorie: 'Immobilier' },
    ]);
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.adCard}>
      <Text style={styles.adTitle}>{item.titre}</Text>
      <Text>{item.description}</Text>
      <Text>Prix: {item.prix}€</Text>
      <Text>Catégorie: {item.categorie}</Text>
      <Button title="Voir Détails" onPress={() => navigation.navigate('AdDetail', { adId: item.id })} />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Annonces Récentes</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Rechercher des annonces..."
        value={searchTerm}
        onChangeText={setSearchTerm}
      />
      {/* Vous pouvez ajouter des filtres plus complexes ici */}
      <FlatList
        data={annonces.filter(ad => ad.titre.toLowerCase().includes(searchTerm.toLowerCase()))}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={<Text>Aucune annonce disponible.</Text>}
      />
      <Button title="Publier une Annonce" onPress={() => navigation.navigate('AdForm')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 16,
  },
  adCard: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  adTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
});

export default HomeScreen;