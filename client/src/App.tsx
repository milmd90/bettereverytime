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
  About,
  Blog,
  Error,
  Home,
  Login,
  MusicTheory,
  Profile,
  Scales,
  Signup,
  Tabulator
} from './pages/index.ts';
import OutsideClickHandler from './components/OutsideClickHandler.tsx';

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
            <OutsideClickHandler onOutsideClick={() => setMenuOpen(false)}>
              <Menu
                open={menuOpen}
                onClick={() => setMenuOpen(false)}
              />
            </OutsideClickHandler>
            <div className='page'>
              <Routes>
                <Route
                  path="/"
                  element={<Home />}
                />
                <Route
                  path="/about"
                  element={<About />}
                />
                <Route
                  path="/blog"
                  element={<Blog />}
                />
                <Route
                  path="/login"
                  element={<Login />}
                />
                <Route
                  path="/music-theory"
                  element={<MusicTheory />}
                />
                <Route
                  path="/profile/:username"
                  element={<Profile />}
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
                  path="/signup"
                  element={<Signup />}
                />
                <Route
                  path="*"
                  element={<Error />}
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
