// Example 2: Ternary Operator (inline) - show loading, error or success inside the JSX
function StatusMessage({ isLoading, error }) {
  return (
    <div>
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error.message}</p>
      ) : (
        <p>Data loaded successfully!</p>
      )}
    </div>
  )
}

function TernaryDemo() {
  return (
    <div>
      <StatusMessage isLoading={true} />
      <StatusMessage isLoading={false} error={{ message: 'Network error' }} />
      <StatusMessage isLoading={false} error={null} />
    </div>
  )
}

export default TernaryDemo
