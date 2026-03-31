
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  decreaseqty,
  increaseqty,
  removeItem,
} from '../redux/slice/cartslice';
import { Bottomviewcomponent } from '../src/components/bottomviewcomponent';

const CartScreen = () => {
  const user = useSelector(state => state.authentication.currentlogin);
  const dispatch = useDispatch();

  const cartitem = useSelector(
    state => state.cartdata.cartitem[user?.id] || [],
  );

  const removeProduct = item => {
    dispatch(removeItem({ userId: user.id, item }));
  };

  const increment = item => {
    dispatch(increaseqty({ userId: user.id, item }));
  };

  const decrement = item => {
    dispatch(decreaseqty({ userId: user.id, item }));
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

          <View style={styles.metaRow}>
            <Text style={styles.metaText}>Size: {item.size}</Text>
            <Text style={styles.metaText}>Color: {item.color}</Text>
          </View>

          <Text style={styles.price}>Rs {item.price}</Text>

          <View style={styles.actionRow}>
            <View style={styles.qtyBox}>
              <TouchableOpacity onPress={() => decrement(item)}>
                <Text style={styles.qtyBtn}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qtyText}>{item.quantity}</Text>

              <TouchableOpacity onPress={() => increment(item)}>
                <Text style={styles.qtyBtn}>+</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => removeProduct(item)}>
              <Image
                source={require('../assets/close.png')}
                style={styles.deleteIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Cart</Text>

      <FlatList
        data={cartitem}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <Bottomviewcomponent />
    </View>
  );
};

export default CartScreen;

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

  metaRow: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 5,
  },

  metaText: {
    fontSize: 12,
    color: '#666',
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF7A00',
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDEDED',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },

  qtyBtn: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 8,
  },

  qtyText: {
    fontSize: 14,
    fontWeight: '600',
  },

  deleteIcon: {
    width: wp('5%'),
    height: hp('2.5%'),
    tintColor: 'red',
  },
});
