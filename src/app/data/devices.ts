import { Device } from '../models/device.models';

export const DEVICES: Device[] = [
  {
    id: 'cc1',
    name: 'CharaChorder One',
    abbreviation: 'CC1',
    taglineKey: 'devices.cc1.tagline',
    descriptionKey: 'devices.cc1.description',
    switchesPerHand: 9,
    thumbSwitchesPerHand: 3,
    notesKey: 'devices.cc1.notes',
  },
  {
    id: 'cc2',
    name: 'CharaChorder Two',
    abbreviation: 'CC2',
    taglineKey: 'devices.cc2.tagline',
    descriptionKey: 'devices.cc2.description',
    switchesPerHand: 9,
    thumbSwitchesPerHand: 3,
    productUrl: 'https://www.charachorder.com/products/cc2',
  },
  {
    id: 'ccu',
    name: 'CCU',
    abbreviation: 'CCU',
    taglineKey: 'devices.ccu.tagline',
    descriptionKey: 'devices.ccu.description',
    switchesPerHand: 9,
    thumbSwitchesPerHand: 3,
    productUrl: 'https://www.charachorder.com/products/ccu',
  },
  {
    id: 'master-forge',
    name: 'Master Forge',
    abbreviation: 'M4G',
    taglineKey: 'devices.master-forge.tagline',
    descriptionKey: 'devices.master-forge.description',
    switchesPerHand: 8,
    thumbSwitchesPerHand: 2,
    notesKey: 'devices.master-forge.notes',
  },
];
