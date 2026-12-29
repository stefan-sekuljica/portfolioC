// Question 3 – Security Audit Using JWT

export default function Q3() {
  return (
    <div className="question">
      <h2>Question 3: Security Audit</h2>

      <div className="question-text">
        <p>A teammate has written the following React Native code to save the JWT after login:</p>
        <pre><code>{`import AsyncStorage from '@react-native-async-storage/async-storage'

async function saveToken(token) {
  await AsyncStorage.setItem('jwt', token)
}`}</code></pre>
        <p>
          Identify the security concern with this approach. What should be used instead, and
          why is it more secure on both iOS and Android?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p>
          The problem with saving the JWT in <code>AsyncStorage</code> is that the token is
          stored without encryption, making it easier for someone to access it if the device is
          compromised.
        </p>
        <p>
          If someone got the token, they could pretend to be the logged-in user and access their
          account while the token is still valid.
        </p>
        <p>
          Instead, my teammate should use <code>SecureStore</code> to store the JWT securely:
        </p>
        <pre><code>{`import * as SecureStore from 'expo-secure-store'

async function saveToken(token) {
  await SecureStore.setItemAsync('jwt', token)
}`}</code></pre>
        <p>
          It is safer on iOS because <code>SecureStore</code> uses the iOS Keychain to protect
          sensitive information.
        </p>
        <p>
          It is safer on Android because <code>SecureStore</code> encrypts the stored data using
          encryption keys protected by the Android Keystore.
        </p>
      </div>
    </div>
  )
}