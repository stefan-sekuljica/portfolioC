// Question 4 – Converting ReviewList in React to FlatList in RN

export default function Q4() {
  return (
    <div className="question">
      <h2>Question 4: Converting ReviewList to FlatList</h2>

      <div className="question-text">
        <p>
          Here is the <code>ReviewList.jsx</code> component from the Movie Review App:
        </p>
        <pre><code>{`export default function ReviewList({ reviews }) {
  return (
    <div className="review-list">
      {reviews.map(r => (
        <div key={r.id} className="card">
          <strong>{r.title}</strong>
          <p>{r.body}</p>
          <small>Rating: {r.rating}/5</small>
        </div>
      ))}
    </div>
  )
}`}</code></pre>
        <p>
          Sketch how you would rewrite this component for React Native using{' '}
          <code>FlatList</code>. Your answer should show the <code>FlatList</code> props you
          would use (<code>data</code>, <code>keyExtractor</code>, <code>renderItem</code>)
          and replace the <code>div</code> and <code>p</code> elements with their React
          Native equivalents.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <pre><code>{`import { FlatList, View, Text } from 'react-native'

// title and body are called productTitle and reviewText in my Product Review App
export default function ReviewList({ reviews }) {
  return (
    <FlatList
      data={reviews}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View>
          <Text>{item.title}</Text>
          <Text>{item.body}</Text>
          <Text>Rating: {item.rating}/5</Text>
        </View>
      )}
    />
  )
}`}</code></pre>
        <p>
          <code>FlatList</code> is better than <code>.map()</code> for long lists because it
          only renders items that are visible or close to the screen, rather than loading the
          entire list at once. This improves performance and reduces memory usage.
        </p>
        <p>
          <code>div</code> becomes <code>View</code> and <code>p</code> becomes{' '}
          <code>Text</code> because React Native does not use HTML elements. <code>View</code>{' '}
          is used to group components, while <code>Text</code> is used to display written
          content.
        </p>
      </div>
    </div>
  )
}