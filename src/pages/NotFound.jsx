import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">404 - Page not found</h1>
      <Link to="/" className="text-purple-700 underline">Back to home</Link>
    </div>
  );
}

export default NotFound;