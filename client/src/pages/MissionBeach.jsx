import MissionPage from '../components/MissionPage';
import { MISSION_PAGES } from '../data/missionPages';

export default function MissionBeach() {
  return <MissionPage data={MISSION_PAGES.beach} slug="mission-beach" />;
}
