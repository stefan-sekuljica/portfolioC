// Question 1 – Forms in React Native

export default function Q1() {
  return (
    <div className="question">
      <h2>Question 1: Forms in React Native</h2>

      <div className="question-text">
        <p>
          React Native does not have a <code>&lt;form&gt;</code> element. Looking at the login
          form you built in Prac 6 (<code>LoginForm.jsx</code>), explain how you would rebuild
          it for a mobile app.
        </p>
        <p>
          Which React Native components would replace <code>&lt;form&gt;</code>,{' '}
          <code>&lt;input type="text"&gt;</code>, and <code>&lt;button&gt;</code>? How would
          you handle the submit action without an <code>onSubmit</code> event?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p>
          Instead of <code>&lt;form&gt;</code> I would use <code>View</code>. It groups the
          login components together on the screen.
        </p>
        <p>
          Instead of <code>&lt;input&gt;</code> I would use <code>TextInput</code>. It allows
          the user to enter their email and password.
        </p>
        <p>
          Instead of <code>&lt;button&gt;</code> I would use <code>Pressable</code>. It allows
          the user to tap the login button.
        </p>
        <p>
          Without <code>onSubmit</code>, I would use <code>onPress</code> on the button. When
          the user taps the button, <code>handleSubmit</code> runs and sends their login
          details to the server.
        </p>
        <p>
          I would not need <code>e.preventDefault()</code> because React Native does not use
          browser forms, so there is no automatic page reload to prevent.
        </p>
        <p>
          In my <code>LoginForm.jsx</code>, <code>useState</code> is still needed to manage the
          email and password, and <code>fetch</code> is still used to send the login details to
          the server.
        </p>
      </div>
    </div>
  )
}