import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';

const PaymentScreen = ({ route, navigation }) => {
  const { item } = route.params;

  const [cardNumber, setcardNumber] = useState('');
  const [name, setname] = useState('');
  const [expiry, setexpiry] = useState('');
  const [cvv, setcvv] = useState('');

  const handlePayment = () => {
    if (!cardNumber || !name || !expiry || !cvv) {
      alert('Please fill all fields');
      return;
    }

    alert('Payment Successful ✅');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Online Payment</Text>

      <TextInput
        placeholder="Card Number"
        keyboardType="numeric"
        value={cardNumber}
        onChangeText={setcardNumber}
        style={styles.input}
      />

      <TextInput
        placeholder="Card Holder Name"
        value={name}
        onChangeText={setname}
        style={styles.input}
      />

      <View style={styles.row}>
        <TextInput
          placeholder="MM/YY"
          value={expiry}
          onChangeText={setexpiry}
          style={[styles.input, { flex: 1, marginRight: 5 }]}
        />

        <TextInput
          placeholder="CVV"
          keyboardType="numeric"
          value={cvv}
          onChangeText={setcvv}
          style={[styles.input, { flex: 1, marginLeft: 5 }]}
        />
      </View>

      <View style={styles.priceBox}>
        <Text>Total Amount</Text>
        <Text style={{ fontWeight: 'bold' }}>Rs {item.price}</Text>
      </View>

      <TouchableOpacity style={styles.payBtn} onPress={handlePayment}>
        <Text style={styles.payText}>Pay Now</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginTop: 10,
  },

  row: {
    flexDirection: 'row',
    marginTop: 10,
  },

  priceBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  payBtn: {
    backgroundColor: '#FF7A00',
    padding: 15,
    borderRadius: 12,
    marginTop: 30,
    alignItems: 'center',
  },

  payText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});