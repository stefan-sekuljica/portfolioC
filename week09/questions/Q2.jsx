// Question 2 – Storage and JWT on Mobile

export default function Q2() {
  return (
    <div className="question">
      <h2>Question 2: Storage on Mobile</h2>

      <div className="question-text">
        <p>
          <code>sessionStorage</code> and <code>localStorage</code> do not exist in React
          Native. In Prac 7 you stored the JWT in <code>sessionStorage</code> so the user
          stayed logged in.
        </p>
        <p>
          Explain why browser storage APIs are unavailable on mobile, and name the React
          Native library that replaces them. What is the difference between{' '}
          <code>AsyncStorage</code> and <code>SecureStore</code>, and which would you use
          for a JWT token? Why?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p>
          <code>sessionStorage</code> and <code>localStorage</code> don't exist in a phone app
          because React Native does not run inside a web browser, so browser storage APIs are
          not available.
        </p>
        <p>
          The library that replaces them is <code>AsyncStorage</code>, which allows data to be
          stored locally on the device.
        </p>
        <p>
          The difference is that <code>AsyncStorage</code> stores data without encryption,
          while <code>SecureStore</code> stores data securely using encryption.
        </p>
        <p>
          For the JWT I would use <code>SecureStore</code>. A JWT contains sensitive
          authentication information, so using <code>SecureStore</code> helps prevent
          unauthorised access to the token.
        </p>
      </div>
    </div>
  )
}