import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Bottomviewcomponent } from '../src/components/bottomviewcomponent';
import { removewishlistitem } from '../redux/slice/wishlist';

const Wishlistsc = () => {
  const dispatch = useDispatch();

  const user = useSelector(state => state.authentication.currentlogin);

  const wishlistitem = useSelector(
    state => state.wishlistdata.wishlistitems[user?.id] || []
  );

  const removeProduct = (item) => {
    dispatch(removewishlistitem({ userId: user.id, itemId: item.id }));
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        <Image
          source={{ uri: item?.image || item?.thumbnail }}
          style={styles.image}
        />

        <View style={styles.detailBox}>
          <Text numberOfLines={1} style={styles.title}>
            {item.title}
          </Text>

          <Text style={styles.price}>Rs {item.price}</Text>

          <TouchableOpacity
            style={styles.deleteBtn}
            onPress={() => removeProduct(item)}
          >
            <Image
              source={require('../assets/close.png')}
              style={styles.deleteIcon}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Wishlist</Text>

      {wishlistitem.length === 0 && (
        <Text style={styles.emptyText}>No items in wishlist 💔</Text>
      )}

      {wishlistitem.length > 0 && (
        <FlatList
          data={wishlistitem}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      <Bottomviewcomponent />
    </View>
  );
};

export default Wishlistsc;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    paddingHorizontal: 10,
  },

  header: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    marginVertical: 12,
    color: '#111',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#555',
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 10,
    marginBottom: 12,
    elevation: 3,
  },

  image: {
    width: wp('20%'),
    height: hp('12%'),
    resizeMode: 'contain',
  },

  detailBox: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'space-between',
  },

  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF7A00',
  },

  deleteBtn: {
    position: 'absolute',
    right: 10,
bottom:0  },

  deleteIcon: {
    width: wp('5%'),
    height: hp('2.5%'),
    tintColor: 'red',
  },
});