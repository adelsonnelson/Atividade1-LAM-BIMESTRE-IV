import React, { useEffect, useState } from 'react';
import { View, FlatList, Image, Text } from 'react-native';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '../config/firebaseConfig';

export default function Feed() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, "atividade01"), orderBy("dataCriacao", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setPosts(postsData);
    });

    return () => unsubscribe();
  }, []);

  return (
    <FlatList
      data={posts}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <View style={{ marginBottom: 20 }}>
          <Image source={{ uri: item.imagemUrl }} style={{ width: '100%', height: 300 }} />
          <Text style={{ padding: 10, fontWeight: 'bold' }}>{item.legenda}</Text>
        </View>
      )}
    />
  );
}