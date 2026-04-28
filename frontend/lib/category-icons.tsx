import {
  faGear,
  faCarBattery,
  faTruckMonster,
  faBatteryHalf,
  faCircle,
  faBaby,
  faCircleDot,
  faPlug,
  faBicycle,
  faOilCan,
  faWrench,
  faHouse,
  faCar,
  faDharmachakra,
  faBoxesStacked,
  IconDefinition,
} from '@fortawesome/free-solid-svg-icons';

export const categoryIcons: Record<string, IconDefinition> = {
  // Main categories
  'aksesoari': faBoxesStacked,
  'akumulatori': faCarBattery,
  'atv': faTruckMonster,
  'baterii': faBatteryHalf,
  'gumi-i-djanti': faDharmachakra,
  'detski-akumulatorni-koli': faCar,
  'djanti': faCircleDot,
  'zaryadni': faPlug,
  'koleleta': faBicycle,
  'masla': faOilCan,
  'trikolki': faBicycle,
  'chasti': faWrench,
  // Sub-categories (ATV)
  'atv-49cc': faTruckMonster,
  'atv-110cc': faTruckMonster,
  'atv-125cc': faTruckMonster,
  // Sub-categories (Parts)
  'chasti-atv-i-skuteri': faWrench,
  'chasti-elektricheski-skuteri': faWrench,
  // Home
  'home': faHouse,
};

export function getCategoryIcon(handle: string): IconDefinition {
  return categoryIcons[handle] || faGear;
}
