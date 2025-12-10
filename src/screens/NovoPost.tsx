import React, { useState } from 'react';
import { View, TextInput, Button, Image, Alert, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from 'firebase/firestore';
import { storage, db } from '../config/firebaseConfig';

export default function NovoPost() {
  const [image, setImage] = useState<string | null>(null);
  const [legenda, setLegenda] = useState('');
  const [uploading, setUploading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handlePost = async () => {
    if (!image || !legenda) return;
    setUploading(true);

    try {
      const response = await fetch(image);
      const blob = await response.blob();
      
      const filename = `atividade01/${Date.now()}.jpg`; 
      const storageRef = ref(storage, filename);
      await uploadBytes(storageRef, blob);
      
      const downloadUrl = await getDownloadURL(storageRef);

      await addDoc(collection(db, "atividade01"), {  
        imagemUrl: downloadUrl,
        legenda: legenda,
        dataCriacao: new Date()
      });

      Alert.alert("Sucesso", "Post enviado!");
      setImage(null);
      setLegenda('');
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Falha ao enviar post.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="Escolher Foto" onPress={pickImage} />
      {image && <Image source={{ uri: image }} style={{ width: 200, height: 200, marginVertical: 10 }} />}
      
      <TextInput 
        placeholder="Escreva uma legenda..."
        value={legenda}
        onChangeText={setLegenda}
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />

      <Button 
        title={uploading ? "Enviando..." : "Postar"} 
        onPress={handlePost} 
        disabled={!image || !legenda || uploading} 
      />
    </View>
  );
}