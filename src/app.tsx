import delay from 'delay';
import React from 'react';
import { Toaster } from 'react-hot-toast';
import { Provider as StoreProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/es/integration/react';

import CssBaseline from '@mui/material/CssBaseline';
import { StyledEngineProvider } from '@mui/material/styles';

import DragDropHandler from './components/DragDropHandler';
import MainTopLevelView from './components/MainTopLevelView';
import SplashScreen from './components/SplashScreen';
import WindowTitleManager from './components/WindowTitleManager';
import AppHotkeys from './features/hotkeys/AppHotkeys';
import HotkeyDialog from './features/hotkeys/HotkeyDialog';
import { pickLocalFileAndLoadShow } from './features/show/actions';
import { loadShowFromRequest } from './features/show/slice';
import { type ShowLoadingRequest } from './features/show/types';
import LanguageWatcher from './i18n/LanguageWatcher';
import rootSaga from './sagas';
import { persistor, store } from './store';
import ThemeProvider, { toastOptions } from './theme';

import '~/../assets/css/aframe.less';
import '~/../assets/css/kbd.css';

import '@fontsource/fira-sans/400.css';
import '@fontsource/fira-sans/500.css';
import 'react-cover-page/themes/dark.css';

let localMusicUrl: string | undefined;

const JugnuWorkspace = () => {
  const [musicName, setMusicName] = React.useState('');
  const [offset, setOffset] = React.useState(0);
  const [status, setStatus] = React.useState('');
  const applyMusic = (url: string, seconds: number) => {
    const show = store.getState().show.data;
    if (!show) { setStatus('Open a show first.'); return; }
    const updated = { ...show, media: { ...show.media, audio: {
      ...show.media?.audio, data: show.media?.audio?.data ?? new Uint8Array(0), url, startTime: seconds, mediaType: 'audio/mpeg' as const
    } } };
    store.dispatch(loadShowFromRequest({ show: updated, audio: url, source: { type: 'object' }, keepCameraPose: true, keepPlayhead: true }));
    setStatus('Music attached to show timeline');
  };
  return <div style={{position:'fixed',top:60,left:12,zIndex:1200,background:'#141414',color:'#fff',padding:12,border:'1px solid #ff941f',borderRadius:8,maxWidth:260,fontSize:12}}>
    <details open>
      <summary style={{color:'#ff941f',cursor:'pointer',fontWeight:700}}>JUGNU WORKSPACE</summary>
      <div style={{display:'grid',gap:8,marginTop:10}}>
        <button onClick={() => { void store.dispatch(pickLocalFileAndLoadShow()); }}>Open animation (.skyc)</button>
        <label>Music track <input type="file" accept="audio/*,.mp3,.wav,.ogg" style={{maxWidth:230}} onChange={event => {
          const file = event.target.files?.[0]; if (!file) return;
          if (!store.getState().show.data) { setStatus('Open a show first.'); return; }
          const previous = localMusicUrl;
          localMusicUrl = URL.createObjectURL(file);
          setMusicName(file.name); applyMusic(localMusicUrl, offset);
          if (previous) URL.revokeObjectURL(previous);
        }} /></label>
        <label>Music start offset (seconds) <input type="number" step="0.1" value={offset} onChange={event => setOffset(Number(event.target.value))} style={{width:75}} /></label>
        <button onClick={() => { if(localMusicUrl) applyMusic(localMusicUrl,offset); else setStatus('Choose a music file first.'); }}>Apply music sync</button>
        <span>{musicName}</span><span role="status">{status}</span>
        <a style={{color:'#ff941f'}} href="https://jugnudroneshows.com/" target="_blank" rel="noreferrer">Jugnu Drone Shows</a>
      </div>
    </details>
  </div>;
};

type AppProps = {
  readonly initialShow?: ShowLoadingRequest;
};

const App = ({ initialShow }: AppProps) => {
  const waitForTopLevelView = React.useCallback(async () => {
    // Start the root saga
    store.runSaga(rootSaga);

    // Load the initial show file (if any)
    if (initialShow) {
      store.dispatch(loadShowFromRequest(initialShow));
    }

    // Give some time for the 3D scene to initialize itself
    await delay(1000);
  }, [initialShow]);

  return (
    <StoreProvider store={store}>
      <StyledEngineProvider injectFirst>
        <ThemeProvider>
          <LanguageWatcher />
          <PersistGate persistor={persistor} onBeforeLift={waitForTopLevelView}>
            {(bootstrapped) => (
              <>
                <SplashScreen visible={!bootstrapped} />
                <DragDropHandler />
                <WindowTitleManager appName='Jugnu Studio' />
                <CssBaseline />
                <AppHotkeys />
                <MainTopLevelView />
                {bootstrapped && <JugnuWorkspace />}
                <HotkeyDialog />
                <Toaster toastOptions={toastOptions} />
              </>
            )}
          </PersistGate>
        </ThemeProvider>
      </StyledEngineProvider>
    </StoreProvider>
  );
};

export default App;
