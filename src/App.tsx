import {MatchingAppDomain} from '@basaldev/nodeblocks-frontend-domain-matching-app';
import React from 'react';
import {ToastContainer} from 'react-toastify';

import {LoadingScreen} from './components/LoadingScreen';
import {pageSize} from './constants';
import {serviceEndpoints} from './constants/env';
import {SigninPage} from './pages/Signin';
import {routes} from './routes';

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
        switch (state.currentPage) {
          case 'home': {
            Page = <div>Home page</div>;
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
            <main className="main-container">
              {state.isLoading && <LoadingScreen />}
              {Page}
            </main>
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;
