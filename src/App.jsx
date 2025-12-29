import './App.css'
import { useState } from 'react'
import authStore from './store';

function App() {
  const [email, setEmail] = useState('eve.holt@reqres.in');
  const [password, setPassword] = useState('cityslicka');

  const authFunc = authStore(state => state.authFunc);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await authFunc(email, password);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button>Login</button>
      </form>
    </div>
  );
}

export default App;
