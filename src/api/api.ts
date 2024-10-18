import {END_POINTS} from '../constant/url';
import instance from '../interceptor/interceptor';

export async function auth(mobile: string) {
  try {
    const response = await instance.post(END_POINTS.LOGIN, {
      mobile,
    });

    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
}

export async function verifyOTP(otp: string, token: string) {
  try {
    const response = await instance.post(
      END_POINTS.OTP,
      {
        otp,
      },
      {
        headers: {
          Authorization: token,
        },
      },
    );

    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
}

export async function createLead(body: any) {
  try {
    const response = await instance.post(END_POINTS.CREATE_LEAD, body);

    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
}

export async function getPartners() {
  try {
    const response = await instance.get(END_POINTS.GET_PARTNER);
    return response.data;
  } catch (error: any) {
    throw new Error(error);
  }
}

function getUserDetails() {}
