import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const OrderHistory = () => {
  const currentuser = useSelector(state => state.authentication.currentlogin);

  const orderget = useSelector(
    state => state.orders.orderhistory[currentuser?.id] || []
  );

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

          <Text style={styles.meta}>
            Size: {item.size} | Color: {item.color}
          </Text>

          <Text style={styles.price}>Rs {item.price}</Text>

          <Text style={styles.qty}>
            Qty: {item.quantity || 1}
          </Text>

          <Text style={styles.status}>Delivered ✅</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Orders</Text>

      {/* Empty State */}
      {orderget.length === 0 && (
        <Text style={styles.emptyText}>No Orders Yet 📦</Text>
      )}

      {orderget.length > 0 && (
        <FlatList
          data={orderget}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      )}
    </View>
  );
};

export default OrderHistory;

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
    marginTop: 60,
    fontSize: 16,
    color: '#777',
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 10,
    marginBottom: 12,
    elevation: 3,
  },

  image: {
    width: wp('22%'),
    height: hp('11%'),
    resizeMode: 'contain',
  },

  detailBox: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'space-between',
  },

  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
  },

  meta: {
    fontSize: 12,
    color: '#666',
  },

  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FF7A00',
  },

  qty: {
    fontSize: 12,
    color: '#444',
  },

  status: {
    fontSize: 12,
    color: 'green',
    fontWeight: '600',
  },
});