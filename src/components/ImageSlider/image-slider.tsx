import React, { memo } from 'react';
import { Dimensions, Image, StyleSheet, View } from 'react-native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';

const { width } = Dimensions.get('window');

const images = [
  { id: '1', uri: 'https://picsum.photos/800/400?image=1' },
  { id: '2', uri: 'https://picsum.photos/800/400?image=2' },
  { id: '3', uri: 'https://picsum.photos/800/400?image=3' },
  { id: '4', uri: 'https://picsum.photos/800/400?image=4' },
];

const ImageSlider = () => {
  return (
    <View style={styles.container}>
      <SwiperFlatList
        autoplay
        autoplayDelay={5}
        autoplayLoop
        showPagination
        paginationDefaultColor="#ddd"
        paginationActiveColor="#007bff"
        data={images}
        renderItem={({ item }) => (
          <View style={styles.child}>
            <Image source={{ uri: item.uri }} style={styles.image} />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  child: {
    width,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width,
    height: 150,
    resizeMode: 'cover',
  },
});

export default memo(ImageSlider);