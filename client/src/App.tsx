import './style/app.css';
import './style/tone-colors.css';
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  createHttpLink
} from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import Header from './components/header/Header.tsx';
import Menu from './components/menu/Menu.tsx';
import {
  About,
  Blog,
  // Checkout,
  Error,
  Home,
  Login,
  MusicTheory,
  Lessons,
  IntroLesson,
  ScaleLesson,
  CAGEDLesson,
  Profile,
  // Return,
  Scales,
  Signup,
  Tabulator,
  UserPage
} from './pages/index.ts';
import OutsideClickHandler from './components/OutsideClickHandler.tsx';
import ScrollToTop from './components/ScrollToTop.ts';

const httpLink = createHttpLink({
  uri: '/graphql',
});

// Construct request middleware that will attach the JWT token to every request as an `authorization` header
const authLink = setContext((_, { headers }) => {
  // get the authentication token from local storage if it exists
  const token = localStorage.getItem('id_token');
  // return the headers to the context so httpLink can read them
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  };
});


const client = new ApolloClient({
  link: authLink.concat(httpLink),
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
            <OutsideClickHandler 
              onOutsideClick={() => setMenuOpen(false)}
              ignoreClickSelectors={['#menu-button']}
            >
              <Menu
                open={menuOpen}
                onClick={() => setMenuOpen(false)}
              />
            </OutsideClickHandler>
            <div className='app-page'>
              <ScrollToTop />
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
                  path="/lessons"
                  element={<Lessons />}
                />
                <Route
                  path="lessons/music-theory"
                  element={<MusicTheory />}
                />
                <Route
                  path="/lessons/intro-to-guitar"
                  element={<IntroLesson />}
                />
                <Route
                  path="/lessons/scales-and-arpeggios"
                  element={<ScaleLesson />}
                />
                <Route
                  path="/lessons/caged-system"
                  element={<CAGEDLesson />}
                />
                <Route
                  path="/profile"
                  element={<Profile />}
                />
                <Route
                  path="/u/:username"
                  element={<UserPage />}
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
                {/* <Route
                  path="/checkout"
                  element={<Checkout />}
                />
                <Route
                  path="/checkoutStatus"
                  element={<Return />}
                /> */}
              </Routes>
            </div>
          </div>
        </div>
      </BrowserRouter>
    </ApolloProvider>
  );
}

export default App;
