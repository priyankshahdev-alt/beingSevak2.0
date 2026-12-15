import MissionPage from '../components/MissionPage';
import { MISSION_PAGES } from '../data/missionPages';

export default function MissionWellness() {
  return <MissionPage data={MISSION_PAGES.arogya} slug="mission-wellness" />;
}
