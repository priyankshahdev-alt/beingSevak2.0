import MissionPage from '../components/MissionPage';
import { MISSION_PAGES } from '../data/missionPages';

export default function MissionAurat() {
  return <MissionPage data={MISSION_PAGES.aurat} slug="mission-aurat" />;
}
