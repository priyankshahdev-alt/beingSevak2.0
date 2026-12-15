import MissionPage from '../components/MissionPage';
import { MISSION_PAGES } from '../data/missionPages';

export default function MissionEco() {
  return <MissionPage data={MISSION_PAGES.ecoWarriors} slug="mission-eco" />;
}
