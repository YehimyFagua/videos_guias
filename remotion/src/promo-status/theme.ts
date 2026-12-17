import {loadFont as loadInstrumentSerif} from '@remotion/google-fonts/InstrumentSerif';
import {loadFont as loadJetBrainsMono} from '@remotion/google-fonts/JetBrainsMono';
import {loadFont as loadJakarta} from '@remotion/google-fonts/PlusJakartaSans';

export const jakarta = loadJakarta('normal', {
  weights: ['500', '700', '800'],
  subsets: ['latin'],
});

export const instrumentSerif = loadInstrumentSerif('italic', {
  weights: ['400'],
  subsets: ['latin'],
});

export const jetBrainsMono = loadJetBrainsMono('normal', {
  weights: ['600'],
  subsets: ['latin'],
});

export const V2_COLORS = {
  obsidian: '#070B09',
  obsidianCard: '#0E1612',
  studioWhite: '#F8F9F7',
  studioSurface: '#FFFFFF',
  graphite: '#0B1210',
  graphiteMuted: '#5B6560',
  darkText: '#FAF9F6',
  darkMuted: '#9BA8A2',
  green: '#03C913',
  greenDark: '#028A0F',
  greenMint: '#4ADE80',
  whatsapp: '#25D366',
  painRed: '#EF4444',
  hairlineDark: 'rgba(255, 255, 255, 0.11)',
  hairlineLight: 'rgba(11, 18, 16, 0.10)',
} as const;

export const V2_SAFE = {
  top: 224,
  bottom: 355,
  left: 72,
  right: 120,
  stageBottom: 472,
} as const;
