import React, { memo, useCallback, useEffect } from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../../components/Header';
import ImageSlider from '../../components/ImageSlider';
import { deleteItem, getItems, initDB } from '../../database/database';
import { Item } from '../../interface/item';
import { removeItem, setItems } from '../../store/action';
import { pushToPage } from '../../utils/navigation';
import pathnames from '../../utils/pathnames';
import styles from './list-screen.style';

const ListScreen = () => {
  const dispatch = useDispatch();
  const items = useSelector((state: Item[]) => state);

  const init = useCallback(async () => {
    try {
      const db = await initDB();
      const data = await getItems(db);
      dispatch(setItems(data));
    } catch (error) {
      console.error('Failed to load items', error);
    }
  }, [dispatch]);

  const handleDelete = useCallback(async (item: Item) => {
    Alert.alert(
      `Hapus ${item.name} ?`,
      'Data yang dihapus tidak bisa dikembalikan.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const db = await initDB();
              await deleteItem(db, item.id);
              dispatch(removeItem(item.id));
            } catch (error) {
              console.error('Delete failed', error);
            }
          },
        },
      ]
    );
  }, [dispatch]);

  const onRedirectForm = useCallback(() => {
    pushToPage(pathnames.FORM_SCREEN);
  }, []);

  const onRedirectEditForm = useCallback((item: Item) => {
    pushToPage(pathnames.FORM_SCREEN, { item });
  }, []);

  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.item}>
      <ImageSlider />
      <View style={styles.flex}>
        <View style={styles.itemText}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemDesc}>{item.description}</Text>
        </View>
        <View style={styles.itemActions}>
          <TouchableOpacity
            onPress={() => onRedirectEditForm(item)}
            style={[styles.btn, styles.editBtn]}
          >
            <Text style={styles.btnText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDelete(item)} style={[styles.btn, styles.delBtn]}>
            <Text style={styles.btnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  useEffect(() => {
    init()
  }, [init]);

  return (
    <View style={styles.container}>
      <Header title="List Item" />
      {items.length === 0 ? (
        <Text style={styles.emptyText}>Data is Empty</Text>
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
      <TouchableOpacity
        onPress={onRedirectForm}
        style={styles.fab}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default memo(ListScreen);