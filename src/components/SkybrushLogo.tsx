import type React from 'react';

const logo = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 110"><rect width="320" height="110" rx="12" fill="#101010"/><text x="160" y="49" text-anchor="middle" font-family="Arial,sans-serif" font-size="35" font-weight="bold" fill="#ff941f">JUGNU</text><text x="160" y="77" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" letter-spacing="5" fill="white">STUDIO</text><text x="160" y="98" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" fill="#ddd">Your Sky, Our Canvas</text></svg>`);

type SkybrushLogoProps = React.ComponentPropsWithoutRef<'img'> & {
  readonly width?: number;
};

const SkybrushLogo = ({ width = 160, ...rest }: SkybrushLogoProps) => (
  <img src={logo} alt='Jugnu Studio' width={width} {...rest} />
);

export default SkybrushLogo;
