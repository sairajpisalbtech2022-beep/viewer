import { CoverPagePresentation as CoverPage } from 'react-cover-page';

import SkybrushLogo from './SkybrushLogo';

type SplashScreenProps = {
  readonly visible: boolean;
};

const SplashScreen = ({ visible = true }: SplashScreenProps) => (
  <CoverPage
    loading
    visible={visible}
    icon={<SkybrushLogo width={180} />}
    title={
      <span>
        Jugnu <b style={{ fontWeight: 400 }}>Studio</b>
      </span>
    }
  />
);

export default SplashScreen;
