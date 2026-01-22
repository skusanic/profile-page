import { Footer, Header, ProfileCard } from "./components";

function App() {
  return (
    <div>
      <Header title="Welcome, welcome!" />
      <ProfileCard name="Sinisa Kusanic" age="99" email="sk@example.com" />
      <Footer footerText="© 2026 Algebra FrontEnd Education" />
    </div>
  );
}

export default App;
