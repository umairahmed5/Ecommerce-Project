import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useDispatch, useSelector } from 'react-redux';
import { addorder } from '../redux/slice/orderhistory';
import { decreaseqty, increaseqty } from '../redux/slice/cartslice';

const Checkout = ({ route, navigation }) => {
  const { item } = route.params;
  const [changeadd, setchangeadd] = useState(false);
  const [address, setaddress] = useState('Insert Address');
  const [selectcatagory, setselectcatagory] = useState('cod');

  const dispatch = useDispatch();
  const user = useSelector(state => state.authentication.currentlogin);

  // Redux se current cart item ko reactive track karo
  const currentCartItem = useSelector(state => {
    const cartitem = state.cartdata.cartitem[user?.id] || [];
    return cartitem.find(
      p => p.id === item.id && p.size === item.size && p.color === item.color
    );
  });

  const increment = () => {
    dispatch(increaseqty({ userId: user.id, item }));
  };

  const decrement = () => {
    dispatch(decreaseqty({ userId: user.id, item }));
  };

  const placeorderbutton = () => {
    if (address === "Insert Address") {
      alert("Enter Valid Address");
    } else {
      const data = dispatch(
        addorder({
          userid: user?.id,
          items: item,
        })
      );
      alert("Order Placed");
      console.log("Order Data:", data);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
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

            <View style={styles.qtyBox}>
              <TouchableOpacity onPress={decrement}>
                <Text style={styles.qtyBtn}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qtyText}>{currentCartItem?.quantity || 1}</Text>

              <TouchableOpacity onPress={increment}>
                <Text style={styles.qtyBtn}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
            <TouchableOpacity onPress={() => setchangeadd(!changeadd)}>
              <Text style={styles.change}>Change</Text>
            </TouchableOpacity>
          </View>

          {changeadd && (
            <View style={styles.addressInputBox}>
              <TextInput
                placeholder="Insert Address here"
                onChangeText={setaddress}
                style={styles.textInput}
              />
              <TouchableOpacity onPress={() => setchangeadd(false)}>
                <Image
                  source={require('../assets/add.png')}
                  style={styles.addIcon}
                />
              </TouchableOpacity>
            </View>
          )}
          <Text style={styles.address}>
            {address ? address : 'No address added'}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>

          <TouchableOpacity
            style={
              selectcatagory === 'cod' ? styles.paymentActive : styles.paymentBox
            }
            onPress={() => setselectcatagory('cod')}
          >
            <Text style={styles.paymentText}>Cash on Delivery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={
              selectcatagory === 'online'
                ? styles.paymentActive
                : styles.paymentBox
            }
            onPress={() => {
              setselectcatagory('online');
              navigation.navigate('PaymentAddress', { item });
            }}
          >
            <Text style={styles.paymentText}>Online Payment</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Details</Text>

          <View style={styles.priceRow}>
            <Text>Price</Text>
            <Text>Rs {item.price}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text>Delivery</Text>
            <Text style={{ color: 'green' }}>Free</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={{ fontWeight: '700' }}>Total</Text>
            <Text style={{ fontWeight: '700' }}>Rs {item.price}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <View>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.total}>Rs {item.price}</Text>
        </View>

        <TouchableOpacity style={styles.orderBtn} onPress={placeorderbutton}>
          <Text style={styles.btnText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Checkout;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F8' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 12,
    margin: 10,
    elevation: 4,
  },
  image: { width: wp('25%'), height: hp('12%'), resizeMode: 'contain' },
  detailBox: { flex: 1, marginLeft: 10, justifyContent: 'space-between' },
  title: { fontSize: 15, fontWeight: '700', color: '#111' },
  meta: { fontSize: 12, color: '#666', marginVertical: 4 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#FF7A00' },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    borderRadius: 10,
    width: 100,
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  qtyBtn: { fontSize: 18, fontWeight: 'bold' },
  qtyText: { fontSize: 14, fontWeight: '600' },
  section: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 15,
    marginHorizontal: 10,
    marginTop: 10,
    elevation: 2,
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', marginBottom: 6 },
  address: { color: '#555', fontSize: 13 },
  change: { color: '#FF7A00', fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  paymentBox: { padding: 10, borderRadius: 10, backgroundColor: '#fff', marginTop: 6 },
  paymentActive: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#FFE8D9',
    borderWidth: 1,
    borderColor: '#FF7A00',
    marginTop: 6,
  },
  paymentText: { fontSize: 14 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  divider: { height: 1, backgroundColor: '#ddd', marginVertical: 8 },
  bottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 10,
  },
  totalLabel: { fontSize: 12, color: '#666' },
  total: { fontSize: 18, fontWeight: '700' },
  orderBtn: {
    backgroundColor: '#FF7A00',
    paddingHorizontal: 25,
    height: 45,
    borderRadius: 12,
    justifyContent: 'center',
    elevation: 5,
  },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  addressInputBox: {
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    borderRadius: 12,
    flex: 1,
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInput: { height: 45, flex: 1, color: "#554e4e" },
  addIcon: { width: wp('5%'), height: hp('2%'), tintColor: 'black' },
});