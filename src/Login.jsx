export default function Login({ login }) {
  return (
    <div className="page">
      <div className="card">
        <h2>Login</h2>

        <input type="email" placeholder="Email ID" />
        <input type="password" placeholder="Password" />

        <button onClick={login}>Login</button>
      </div>
    </div>
  );
}