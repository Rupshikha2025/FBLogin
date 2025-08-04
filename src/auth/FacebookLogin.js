import auth from '@react-native-firebase/auth';
import {LoginManager, AccessToken, Profile} from 'react-native-fbsdk-next';

export async function facebookLogin() {
  try {
    // Step 1: Request Facebook login
    const result = await LoginManager.logInWithPermissions(["public_profile", "email"]);
    console.log('Facebook login result:', result);

    if (result.isCancelled) {
      console.log('User cancelled the login process');
      throw 'User cancelled the login process';
    }

    // Step 2: Get Access Token
    const data = await AccessToken.getCurrentAccessToken();
    console.log('Access token data:', data);
    if (!data) {
      console.log('Something went wrong obtaining access token');
      throw 'Something went wrong obtaining access token';
    }

    // Step 3: Create Firebase credential
    const facebookCredential = auth.FacebookAuthProvider.credential(data.accessToken);
    console.log('Firebase credential:', facebookCredential);

    // Step 4: Sign in with Firebase
    const userCredential = await auth().signInWithCredential(facebookCredential);
    console.log('Firebase signInWithCredential result:', userCredential);
    return userCredential;
  } catch (error) {
    console.error('Facebook login error:', error);
    throw error;
  }
}
