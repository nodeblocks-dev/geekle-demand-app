import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {ResultRender} from '../types';
import {LoginResultData} from './types';

export const useLoginPage = (state: AppState, middleware: AppMiddleware): ResultRender<LoginResultData> => {
  const onLogin = async (email: string, password: string) => {
    const result = await middleware.onActionLogin({email, password});
    if (result?.ok) {
      middleware.onSuccessLogin(state.intendedUrl || routes.applications);
      return;
    }
    //todo: fix types
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    if (result?.error?.response?.data?.innerError?.code === 'user_is_locked') {
      middleware.redirect(routes.errorPage('blocked'));
      return;
    }
  };

  return {
    type: 'render',
    data: {
      onLogin,
      error: getErrorMessage(state.errors),
      isLoading: state.isLoading,
      intendedUrl: state.intendedUrl,
      onRedirect: middleware.redirect,
    },
  };
};
