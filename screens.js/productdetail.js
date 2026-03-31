import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/slice/cartslice';

const ProductDetail = ({ route, navigation }) => {
  const [selectsize, setselectsize] = useState(null);
  const [selectcolor, setselectcolor] = useState(null);

  const dispatch = useDispatch();
  const { item } = route.params;
  const user = useSelector(state => state.authentication.currentlogin);

  const productsize = [
    { size: '7', id: 1 },
    { size: '8', id: 2 },
    { size: '9', id: 3 },
    { size: '10', id: 4 },
    { size: '11', id: 5 },
    { size: '12', id: 6 },
  ];

  const cartbutton = () => {
    if (!selectsize || !selectcolor) {
      alert('Please select size and color');
      return;
    }

    dispatch(
      addItem({
        userId: user?.id,
        item: {
          ...item,
          size: selectsize,
          color: selectcolor,
        },
      }),
    );

    alert('Item added to cart');
    navigation.replace('home');
  };
  const buybutton = () => {
    if (!selectsize || !selectcolor) {
      alert('Please select size and color');
      return;
    }

    navigation.replace('checkoutscreen',{
      item:{
        ...item,
        size:selectsize,
        color :selectcolor
      }
    });
  };

  const renderItem = ({ item }) => {
    const isSelected = selectsize === item.size;

    return (
      <TouchableOpacity
        onPress={() => setselectsize(item.size)}
        style={[styles.sizeBox, isSelected && styles.sizeSelected]}
      >
        <Text style={[styles.sizeText, isSelected && { color: '#fff' }]}>
          {item.size}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.mainview}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageCard}>
          <Image
            source={{ uri: item?.image || item?.thumbnail }}
            style={styles.image}
          />
        </View>

        <Text style={styles.title}>{item.title}</Text>

        <Text style={styles.rating}>⭐⭐⭐⭐☆</Text>

        <Text style={styles.price}>Rs {item.price}</Text>

        <Text style={styles.sectionTitle}>Select Size</Text>
        <FlatList
          data={productsize}
          renderItem={renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
        />

        <Text style={[styles.sectionTitle, { marginTop: 10 }]}>
          Select Color
        </Text>

        <View style={styles.colorRow}>
          {['red', 'blue', 'white', 'yellow', 'orange'].map(color => (
            <TouchableOpacity
              key={color}
              onPress={() => setselectcolor(color)}
              style={[
                styles.colorCircle,
                { backgroundColor: color },
                selectcolor === color && styles.colorSelected,
              ]}
            />
          ))}
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          {item.description || 'No description available'}
        </Text>
      </ScrollView>

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.cartBtn} onPress={cartbutton}>
          <Text style={styles.btnText}>Add To Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyBtn} onPress={buybutton}>
          <Text style={styles.btnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductDetail;

const styles = StyleSheet.create({
  mainview: {
    flex: 1,
    backgroundColor: '#F8F9FB',
    padding: 12,
  },

  imageCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    alignItems: 'center',
    elevation: 6,
    marginBottom: 15,
    position: 'relative',
  },

  image: {
    width: 240,
    height: 240,
    resizeMode: 'contain',
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111',
    marginBottom: 5,
  },

  rating: {
    color: '#f5a623',
    marginBottom: 5,
  },

  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF7A00',
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },

  description: {
    color: '#666',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 20,
  },

  sizeBox: {
    width: 50,
    height: 45,
    backgroundColor: '#E5E7EB',
    marginRight: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sizeSelected: {
    backgroundColor: '#FF7A00',
    transform: [{ scale: 1.05 }],
  },

  sizeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

  colorRow: {
    flexDirection: 'row',
    marginVertical: 10,
  },

  colorCircle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 10,
  },

  colorSelected: {
    borderWidth: 3,
    borderColor: '#000',
    transform: [{ scale: 1.1 }],
  },

  btnRow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#fff',
    elevation: 15,
  },

  cartBtn: {
    width: '48%',
    height: 55,
    backgroundColor: '#333',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },

  buyBtn: {
    width: '48%',
    height: 55,
    backgroundColor: '#FF7A00',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
