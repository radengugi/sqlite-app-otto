import { useNavigation, useRoute } from '@react-navigation/native';
import React, { memo, useCallback, useEffect, useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import Header from '../../components/Header';
import { updateItem as dbUpdate, initDB, insertItem } from '../../database/database';
import { Item } from '../../interface/item';
import { addItem, updateItem } from '../../store/action';
import styles from './form-screen.style';

type RouteParams = {
  item?: Item;
};

const FormScreen = () => {
  const dispatch = useDispatch();
  const route = useRoute();
  const item = (route.params as RouteParams)?.item;
  const navigation = useNavigation();

  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  useEffect(() => {
    if (item) {
      setName(item.name);
      setDescription(item.description);
    }
  }, [item]);

  const handleSubmit = useCallback(async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Nama tidak boleh kosong');
      return;
    }
    try {
      const db = await initDB();
      if (item) {
        await dbUpdate(db, item.id, name.trim(), description.trim());
        dispatch(updateItem({ id: item.id, name: name.trim(), description: description.trim() }));
      } else {
        await insertItem(db, name.trim(), description.trim());
        const items = await db.executeSql('SELECT * FROM items ORDER BY id DESC LIMIT 1');
        const newItem = items[0].rows.item(0) as Item;
        dispatch(addItem(newItem));
      }
      navigation.goBack();
    } catch (error) {
      console.error('Submit error', error);
      Alert.alert('Error', 'Gagal menyimpan data');
    }
  }, [description, dispatch, item, name, navigation]);

  return (
    <View style={styles.container}>
      <Header title={item ? 'Edit Item' : 'Add Item'} />
      <View style={styles.form}>
        <View>
          <TextInput
            style={styles.input}
            placeholder="Name"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Description"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
        </View>
        <TouchableOpacity onPress={handleSubmit} style={styles.submitBtn}>
          <Text style={styles.submitBtnText}>{item ? 'Update Item' : 'Save Item'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(FormScreen);