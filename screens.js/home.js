import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import axios from 'axios';
import { Bottomviewcomponent } from '../src/components/bottomviewcomponent';
import { AddWishlistItem } from '../redux/slice/wishlist';

const Home = ({ navigation }) => {
  const [data, setdata] = useState([]);
  const [name, setname] = useState('');
  const [selected, setselected] = useState(0);
  const selector = useSelector(state => state.authentication.currentlogin);
  const dispatchdata = useDispatch();
  const iconlist = [
    { icon: require('../assets/shirt.png'), text: 'All', id: 0 },
    { icon: require('../assets/shirt.png'), text: 'Clothing', id: 1 },
    { icon: require('../assets/shirt.png'), text: 'Shoes', id: 2 },
    { icon: require('../assets/shirt.png'), text: 'Electronic', id: 3 },
    { icon: require('../assets/shirt.png'), text: 'Home', id: 4 },
  ];

  useEffect(() => {
    const fetchdata = async () => {
      try {
        if (selected === 0) {
          const allcatagory = await axios.get(
            'https://fakestoreapi.com/products',
          );

          const catagaryMcloths = await axios.get(
            "https://fakestoreapi.com/products/category/men's clothing",
          );
          const catagaryWcloths = await axios.get(
            "https://fakestoreapi.com/products/category/women's clothing",
          );
          const catagorymenshoes = await axios.get(
            'https://dummyjson.com/products/category/mens-shoes',
          );

          const catagorywomenshoes = await axios.get(
            'https://dummyjson.com/products/category/womens-shoes',
          );

          setdata([
            ...allcatagory.data,
            ...catagaryMcloths.data,
            ...catagaryWcloths.data,
            ...catagorymenshoes.data.products,
            ...catagorywomenshoes.data.products,
          ]);
        } else if (selected === 1) {
          const men = await axios.get(
            "https://fakestoreapi.com/products/category/men's clothing",
          );

          const women = await axios.get(
            "https://fakestoreapi.com/products/category/women's clothing",
          );

          setdata([...men.data, ...women.data]);
        } else if (selected === 2) {
          const menshoes = await axios.get(
            'https://dummyjson.com/products/category/mens-shoes',
          );

          const womenshoes = await axios.get(
            'https://dummyjson.com/products/category/womens-shoes',
          );

          setdata([...menshoes.data.products, ...womenshoes.data.products]);
        } else if (selected === 3) {
          const electronics = await axios.get(
            'https://dummyjson.com/products/category/smartphones',
          );

          setdata(electronics.data.products);
        } else if (selected === 4) {
          const furniture = await axios.get(
            'https://dummyjson.com/products/category/furniture',
          );

          const homeapp = await axios.get(
            'https://dummyjson.com/products/category/kitchen-accessories',
          );

          setdata([...furniture.data.products, ...homeapp.data.products]);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchdata();
  }, [selected]);
  const filtereditem =
    name.length === 0
      ? data
      : data.filter(item =>
          item.title.toLowerCase().includes(name.toLowerCase()),
        );

  const addwishlist = (item) => {
    const data =  dispatchdata(AddWishlistItem({ userId: selector.id, item }));
   

    alert('item Added to wishlist');
  console.log("wishlist" ,data)

  };

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={{ alignItems: 'center', marginHorizontal: 14 }}
        onPress={() => {
          setselected(item.id);
        }}
      >
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: selected === item.id ? '#4F46E5' : '#E5E7EB',
            borderRadius: 5,
            width: wp('10%'),
            height: hp('6%'),
            marginTop: 10,
          }}
        >
          <Image
            source={item.icon}
            style={{ width: wp('8%'), height: hp('4%') }}
          />
        </View>
        <Text style={{ fontSize: 12 }}>{item.text}</Text>
      </TouchableOpacity>
    );
  };

  const renderItem1 = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate('productdetail', { item });
        }}
        style={{
          width: '45%',
          backgroundColor: '#fff',
          margin: 10,
          borderRadius: 15,
          padding: 10,
          elevation: 4,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            addwishlist(item);
          }}
          style={{
            position: 'absolute',
            right: 8,
            top: 8,
            zIndex: 1,
            backgroundColor: '#fff',
            borderRadius: 20,
            padding: 5,
            elevation: 3,
          }}
        >
          <Image
            source={require('../assets/fav.png')}
            style={{
              width: 20,
              height: 20,
              tintColor: 'black',
            }}
          />
        </TouchableOpacity>
        <Image
          source={{ uri: item?.image || item?.thumbnail }}
          style={{
            width: '100%',
            height: hp('15%'),
            resizeMode: 'contain',
          }}
        />

        <Text numberOfLines={1}>
          {item?.title.split(' ').slice(0, 3).join(' ')}
        </Text>
        <Text style={{ fontWeight: 'bold', color: '#FF7A00' }}>
          Rs: {item?.price}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        <View style={styles.container}>
          <View style={{ paddingHorizontal: 15 }}>
            <Text style={{ fontSize: 22, fontWeight: '700', color: '#111' }}>
              Hello, {selector?.name || 'User'}
            </Text>
            <Text style={styles.toptext}>Find your favourite products!</Text>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 15,
              }}
            >
              <View style={styles.inputview}>
                <Image
                  source={require('../assets/search.png')}
                  style={styles.searchicon}
                />
                <TextInput
                  placeholder="Search"
                  style={styles.input}
                  onChangeText={setname} placeholderTextColor={"#554e4e"}
                />
              </View>

              <TouchableOpacity style={styles.filterbutton}>
                <Image
                  source={require('../assets/home.png')}
                  style={styles.filterIcon}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: '#fff',
              borderTopLeftRadius: 25,
              borderTopRightRadius: 25,
              paddingTop: 10,
            }}
          >
            <FlatList
              data={iconlist}
              renderItem={renderItem}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 10 }}
              style={{ maxHeight: hp('10%') }}
            />

            <View style={styles.populertextmainview}>
              <Text style={styles.populertext}>Popular Products</Text>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginRight: 5,
                }}
              >
                <Text style={styles.seealltext}>See all</Text>
                <Image
                  source={require('../assets/right.png')}
                  style={styles.rihticon}
                />
              </TouchableOpacity>
            </View>

            <FlatList
              data={filtereditem}
              renderItem={renderItem1}
              keyExtractor={item => item?.id?.toString()}
              numColumns={2}
              nestedScrollEnabled={true}
            />
          </View>
        </View>
      </ScrollView>

      <Bottomviewcomponent />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F8F9FB',
    paddingTop: hp('5%'),
  },

  toptext: {
    fontSize: 12,
    color: '#5e5858dd',
    marginBottom: 15,
  },

  inputview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    borderRadius: 12,
    flex: 1,
    elevation: 2,
  },

  input: {
    height: 40,
    marginLeft: 5,
    flex: 1, color: 'black'
  },

  searchicon: {
    width: wp('5%'),
    height: hp('3.5%'),
  },

  filterbutton: {
    backgroundColor: 'rgb(16, 18, 192)',
    width: wp('9%'),
    height: hp('5.5%'),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginLeft: 5,
  },

  filterIcon: {
    width: wp('7%'),
    height: hp('3.5%'),
    tintColor: 'white',
  },

  populertext: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 15,
    marginTop: 10,
  },

  seealltext: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 15,
    color: '#4d50e2',
  },

  rihticon: {
    width: wp('7%'),
    height: hp('3%'),
    tintColor: '#4d50e2',
  },

  populertextmainview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
