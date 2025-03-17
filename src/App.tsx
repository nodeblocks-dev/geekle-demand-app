import {MatchingAppDomain} from '@basaldev/nodeblocks-frontend-domain-matching-app';
import React from 'react';
import {ToastContainer} from 'react-toastify';

import {AsideBar} from './components/AsideBar';
import {Footer} from './components/Footer';
import {LoadingScreen} from './components/LoadingScreen';
import {NavBar} from './components/NavBar';
import {pageSize} from './constants';
import {serviceEndpoints} from './constants/env';
import {HomePage} from './pages/Home';
import {SigninPage} from './pages/Signin';
import {routes} from './routes';
import {CustomProduct} from './types/product';

function App() {
  return (
    <MatchingAppDomain
      applicationType={['demand']}
      serviceEndpoints={serviceEndpoints}
      logoutRedirectUrl="/login"
      notLoggedInRedirect="/login"
      sessionType="local_storage"
      loggedInRedirectUrl={routes.home}
      pageSize={pageSize}
    >
      {({state, middleware}) => {
        if (import.meta.env.DEV) {
          console?.log?.('state', state);
          console?.log?.('middleware', middleware);
        }
        let Page = null;
        const isLoggedIn = middleware.isLoggedIn();

        switch (state.currentPage) {
          case 'home': {
            if (middleware.isLoggedIn()) {
              middleware.redirect(routes.page);
              return;
            }
            Page = (
              <HomePage
                attributes={state.homeProducts?.[0]?.attributes || []}
                products={(state.homeProducts || []) as unknown as CustomProduct[]}
                onRedirect={middleware.redirect}
              />
            );
            break;
          }
          case 'login': {
            const isLoggedIn = middleware.isLoggedIn();
            if (isLoggedIn) {
              middleware.redirect(state.intendedUrl || routes.home);
            }

            Page = (
              <SigninPage
                hasError={state.hasError}
                isLoading={state.isLoading}
                onLogin={middleware.onActionLogin}
                onSuccessLogin={middleware.onSuccessLogin}
                intendedUrl={state.intendedUrl}
              />
            );
            break;
          }
        }

        const onToggleMenu = () => {
          middleware.onActionToggleMenu(!state.isMenuOpen);
        };

        return (
          <React.Fragment>
            <ToastContainer
              position="top-center"
              autoClose={3000}
              hideProgressBar
              newestOnTop={false}
              closeOnClick={true}
              closeButton={false}
              rtl={false}
              pauseOnFocusLoss
              draggable={false}
              pauseOnHover
              icon={false}
              limit={3}
              toastClassName="toast-container"
            />
            <AsideBar isMenuOpen={state.isMenuOpen} setIsMenuOpen={onToggleMenu} isLoggedIn={isLoggedIn} />
            <NavBar onToggleMenu={onToggleMenu} isLoggedIn={isLoggedIn} onRedirect={middleware.redirect} />
            <main className="main-container">
              {state.isLoading && <LoadingScreen />}
              {Page}
            </main>
            <Footer />
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;
