import SpinModel from './SpinModel';
import { profile } from '../data';

export default function Portrait() {
  return (
    <figure className="portrait">
      <div className="instant">
        <img src={profile.photo} alt={profile.name} width="800" height="800" fetchPriority="high" />
        <span aria-hidden="true">{profile.name.split(' ').slice(0, 2).join(' ')}</span>
      </div>
      <svg className="doodles" viewBox="0 0 450 420" aria-hidden="true" fill="none" stroke="currentColor"
        strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M51 80Q51 108 32 112Q52 115 55 141Q56 117 75 110Q55 107 51 80Z" />
        <path d="M29 62q2 13-9 17q11 1 13 13q-1-13 10-16q-11-1-14-14Z" strokeWidth="2.3" />
        <path d="M390 267q11-10 26-17m-25 34q20-5 39-4m-43 20q12 3 23 11" />
      </svg>
      <SpinModel scene="camera" poster="/camera-front.png" label="Rotate camera. Click to flip or drag to spin." />
    </figure>
  );
}
