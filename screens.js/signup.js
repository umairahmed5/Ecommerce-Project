import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { signupreducer } from '../redux/slice/authslice';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
const signup = ({ navigation }) => {
  const [name, setname] = useState('');
  const [email, setemail] = useState('');
  const [Password, setpassword] = useState('');
  const [confirmpassword, setconfirmpassword] = useState('');
  const [checkmark, setcheckmark] = useState(false);
  const dispatch = useDispatch();

  const button = () => {
    if (!name || !email || !Password || !confirmpassword) {
      alert('Enter fields first');
      return;
    }

    if (!email.includes('@gmail.com')) {
      alert('Please enter valid email');
      return;
    }

    if (Password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    if (confirmpassword !== Password) {
      alert('Passwords must be same');
      return;
    }
    const data = dispatch(
      signupreducer({
        name,
        email,
        Password,
        id: Date.now(),
      }),
    );

    alert('Account created successfully');
    navigation.navigate('login');
    console.log('data', data);
  };
  const checkbutton = () => {
    if (!name || !email || !Password || !confirmpassword ||checkmark!==true) {
      alert('Enter Fields First ');
    } else {
      setcheckmark(true);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topview}>
        <Image
          source={require('../assets/store1.png')}
          style={{ width: wp('17%'), height: hp('9%') }}
        />
        <Text style={{ fontSize: wp('3.6%') }}>Fake{'\n'}Store Api</Text>
      </View>
      <Text style={styles.acctext}>Create Account</Text>
      <Text style={{ fontSize: 15, marginBottom: 12 }}>
        Sign up to start your shopping journey
      </Text>
      <View style={styles.input}>
        <Image
          source={require('../assets/icon.png')}
          style={styles.inputicon}
        />
        <TextInput
          onChangeText={setname}
          placeholder="Full Name"
          style={{ flex: 1, color: 'black' }}
          placeholderTextColor={'#554e4e'}
        />
      </View>
      <View style={styles.input}>
        <Image
          source={require('../assets/icon.png')}
          style={styles.inputicon}
        />
        <TextInput
          onChangeText={setemail}
          placeholder="Email Address"
          style={{ flex: 1, color: 'black' }}
          placeholderTextColor={'#222020'}
        />
      </View>
      <View style={styles.input}>
        <Image
          source={require('../assets/icon.png')}
          style={styles.inputicon}
        />
        <TextInput
          onChangeText={setpassword}
          placeholder="Password"
          style={{ flex: 1, color: 'black' }}
          placeholderTextColor={'#554e4e'}
        />
      </View>
      <View style={styles.input}>
        <Image
          source={require('../assets/icon.png')}
          style={styles.inputicon}
        />
        <TextInput
          onChangeText={setconfirmpassword}
          placeholder="Confirm Password"
          style={{ flex: 1, color: 'black' }}
          placeholderTextColor={'#554e4e'}
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={button}>
        <Text style={styles.botontext}>Create Account</Text>
      </TouchableOpacity>
      <View
        style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}
      >
        <TouchableOpacity style={styles.checkboxview} onPress={checkbutton}>
          <Image
            source={require('../assets/check.png')}
            style={[styles.checkboximg,{tintColor:checkmark?"blue":"black"}]}
          />
        </TouchableOpacity>

        <Text style={{ fontSize: 14, fontWeight: '400' }}>
          I agree to the Tearms & Conditions
        </Text>
      </View>
      <Text style={{ fontSize: 14, fontWeight: '500', marginBottom: 12 }}>
        Or sign up with:
      </Text>
      <View style={styles.socielsmainview}>
        <View style={[styles.socielview, { marginRight: 10 }]}>
          <Image
            source={require('../assets/gogol.png')}
            style={styles.socielimg}
          />
        </View>
        <View style={styles.socielview}>
          <Image
            source={require('../assets/fb.png')}
            style={styles.socielimg}
          />
        </View>
        <View style={[styles.socielview, { marginLeft: 10 }]}>
          <Image
            source={require('../assets/gogol.png')}
            style={styles.socielimg}
          />
        </View>
      </View>
      <View style={styles.bottomview}>
        <Text style={{ fontWeight: '500' }}>Already have an account?</Text>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('login');
          }}
        >
          <Text style={styles.logintext}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: '6%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#f5f6fa',
  },
  topview: { flexDirection: 'row', alignItems: 'center' },
  acctext: { fontSize: 26, fontWeight: 'bold' },
  input: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    height: hp('7.7%'),
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
  },
  inputicon: { width: wp('5%'), height: hp('4%') },
  button: {
    backgroundColor: '#1c67e0',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: hp('7%'),
    borderRadius: 10,
    marginBottom: hp('3%'),
  },
  botontext: { fontSize: 18, fontWeight: '500', color: 'white' },
  checkboxview: {
    width: 18,
    height: 18,
    borderWidth: 2,
    borderRadius: 5,
    borderColor: '#7472728c',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  checkboximg: { width: 15, height: 15, },
  socielview: {
    alignItems: 'center',
    justifyContent: 'center',
    width: wp('12%'),
    height: wp('12%'),
    backgroundColor: '#fff',
    borderRadius: 25,
    elevation: 5,
  },
  socielimg: { width: wp('7%'), height: wp('7%') },
  socielsmainview: { flexDirection: 'row', marginBottom: 20 },
  bottomview: { flexDirection: 'row', alignItems: 'center' },
  logintext: { color: '#0b56cf', fontWeight: '500' },
});
