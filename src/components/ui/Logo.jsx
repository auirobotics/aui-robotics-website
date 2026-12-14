import { assetUrl } from '../../lib/club';

// In the dark red theme the header turns black, so it swaps to the white lockup via CSS.
export default function Logo({ inverse = false, className = '' }) {
  return <span className={`brand-lockup ${inverse ? 'brand-lockup--inverse' : ''} ${className}`}>
    <img className="logo-base" src={assetUrl(`brand/aui-logo-${inverse ? 'white' : 'black'}.png`)} alt="AUI Robotics Club" width="1105" height={inverse ? '227' : '233'} />
    {!inverse && <img className="logo-alt" src={assetUrl('brand/aui-logo-white.png')} alt="AUI Robotics Club" width="1105" height="227" />}
  </span>;
}
