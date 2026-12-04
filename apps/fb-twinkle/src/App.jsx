import { FirstBirthdayApp } from '@wedding/shared';
import { party } from './data/party.js';
import { Hero, Intro, art } from './components/Theme.jsx';

export default function App() {
  return <FirstBirthdayApp data={party} Intro={Intro} Hero={Hero} art={art} />;
}
