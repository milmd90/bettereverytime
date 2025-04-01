import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
} from '@apollo/client';
import Header from './components/header/Header';
import Menu from './components/Menu';
import {
  Home,
  Blog,
  Tabulator,
  Scales,
  MusicTheory,
  Login,
  Signup,
  Profile,
  NoMatch
} from './pages/index.ts';


const client = new ApolloClient({
  uri: '/graphql',
  cache: new InMemoryCache(),
});

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <ApolloProvider client={client}>
      <BrowserRouter>
        <div id="app">
          <Header
            title='Better Every Time'
            onMenuClick={() => { setMenuOpen(!menuOpen) }}
          />
          <div id='main'>
              <Menu
                open={menuOpen}
                onClick={() => setMenuOpen(false)}
              />
            <div className='page'>
              <Routes>
                <Route
                  path="/"
                  element={<Home />}
                />
                <Route
                  path="/blog"
                  element={<Blog />}
                />
                <Route
                  path="/tabulator"
                  element={<Tabulator />}
                />
                <Route
                  path="/scales"
                  element={<Scales />}
                />
                <Route
                  path="/music-theory"
                  element={<MusicTheory />}
                />
                <Route
                  path="/signup"
                  element={<Signup />}
                />
                <Route
                  path="/login"
                  element={<Login />}
                />
                <Route
                  path="/profile"
                  element={<Profile />}
                />
                <Route
                  path="*"
                  element={<NoMatch />}
                />
              </Routes>
            </div>
          </div>
        </div>
      </BrowserRouter>
    </ApolloProvider>
  );
}

export default App;
