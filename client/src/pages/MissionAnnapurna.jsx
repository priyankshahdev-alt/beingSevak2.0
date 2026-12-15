import MissionPage from '../components/MissionPage';
import { MISSION_PAGES } from '../data/missionPages';

export default function MissionAnnapurna() {
  return <MissionPage data={MISSION_PAGES.annapurna} slug="mission-annapurna" />;
}
