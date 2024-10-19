import {View, Text, TouchableOpacity, ActivityIndicator} from 'react-native';
import React, {useEffect, useState} from 'react';
import MainLayout from '../component/MainLayout';
import instance from '../interceptor/interceptor';

const ReferalCredits = () => {
  const [loading, setLoading] = useState(false);
  const [referalData, setReferalData] = useState([
    {
      refCode: '3JABOTiz',
      amount: 50,
      claimStatus: 'pending',
    },
    {
      refCode: '3JABOTiz',
      amount: 50,
      claimStatus: 'claimed',
    },
    {
      refCode: '3JABOTiz',
      amount: 50,
      claimStatus: 'claimed',
    },
    {
      refCode: '3JABOTiz',
      amount: 50,
      claimStatus: 'pending',
    },
  ]);
  const getReferrals = async () => {
    setLoading(true);
    try {
      const response = await instance.get('/get-referrals');

      if (response?.data?.success) {
        setReferalData(response?.data?.data);
      } else {
        setReferalData([]);
      }
    } catch (error) {
      setReferalData([]);
    } finally {
      setLoading(false); // Correct use of finally
    }
  };

  useEffect(() => {
    // getReferrals();
  }, []);

  if (loading) {
    <MainLayout>
      <ActivityIndicator size={30} color={'Blue'} />
    </MainLayout>;
  }

  return (
    <MainLayout>
      {referalData?.map(item => {
        return (
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 8,
              paddingHorizontal: 12,
              paddingVertical: 16,
              flexDirection: 'row',
              borderWidth: 1,
              borderColor: '#f2f2f2',
              marginHorizontal: 16,
              marginBottom: 16,
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text style={{fontSize: 20}}>₹ {item?.amount}</Text>
            <TouchableOpacity>
              <Text
                style={{
                  color: item.claimStatus === 'claimed' ? 'green' : '#000',
                  textTransform: 'capitalize',
                }}>
                {item.claimStatus}
              </Text>
            </TouchableOpacity>
          </View>
        );
      })}
    </MainLayout>
  );
};

export default ReferalCredits;
