import type { Accessory, CharacterDesign, Decoration, EyeStyle, Pattern } from '../../types/race';
import { pickUnique, shuffle } from '../../utils/random';

const BASE_COLORS = [
  '#F5D547',
  '#FFF8E7',
  '#2D2D2D',
  '#FFB6C8',
  '#7BC67E',
  '#6BB5FF',
  '#FF9F5A',
  '#C9A0FF',
  '#FFE566',
  '#E8D4B8',
];

const BEAK_COLORS = ['#FF8C42', '#FF6B35', '#E85D04', '#F4A261', '#FFB347'];
const WING_COLORS = ['#E8C547', '#FFFFFF', '#4A4A4A', '#FF9BB3', '#5AAF5A', '#4A9FE8', '#FF8547'];

const EYE_STYLES: EyeStyle[] = ['normal', 'happy', 'wink', 'angry', 'sleepy', 'star'];

const ACCESSORIES: (Accessory | undefined)[] = [
  undefined,
  'glasses',
  'sunglasses',
  'cap',
  'crown',
  'bow',
  'party-hat',
  'scarf',
  'chain',
  'headphones',
  'punk-mohawk',
  'cyber-visor',
  'raver-headband',
  'mustache',
  'flower',
];

const PATTERNS: Pattern[] = ['none', 'stripes', 'spots', 'gradient', 'checkered'];
const DECORATIONS: (Decoration | undefined)[] = [undefined, 'blush', 'star', 'heart', 'sparkle', 'freckles'];
const OUTLINES = ['#3D3529', '#2A2520', '#4A4035', '#1E3A5F', '#5C3D2E'];

/** 50 unique duck designs from parametric combinations */
export const DUCK_DESIGNS: CharacterDesign[] = [
  { id: 'duck-01', baseColor: '#F5D547', beakColor: '#FF8C42', wingColor: '#E8C547', eyeStyle: 'happy', outline: '#3D3529', pattern: 'none', decoration: 'blush' },
  { id: 'duck-02', baseColor: '#FFF8E7', beakColor: '#FF6B35', wingColor: '#FFFFFF', eyeStyle: 'normal', accessory: 'glasses', outline: '#3D3529' },
  { id: 'duck-03', baseColor: '#2D2D2D', beakColor: '#E85D04', wingColor: '#4A4A4A', eyeStyle: 'angry', accessory: 'punk-mohawk', outline: '#2A2520', pattern: 'stripes' },
  { id: 'duck-04', baseColor: '#FFB6C8', beakColor: '#FF8C42', wingColor: '#FF9BB3', eyeStyle: 'happy', accessory: 'bow', outline: '#4A4035', decoration: 'heart' },
  { id: 'duck-05', baseColor: '#7BC67E', beakColor: '#F4A261', wingColor: '#5AAF5A', eyeStyle: 'wink', outline: '#3D3529', pattern: 'spots' },
  { id: 'duck-06', baseColor: '#6BB5FF', beakColor: '#FF6B35', wingColor: '#4A9FE8', eyeStyle: 'normal', accessory: 'cap', outline: '#1E3A5F' },
  { id: 'duck-07', baseColor: '#FF9F5A', beakColor: '#FFB347', wingColor: '#FF8547', eyeStyle: 'sleepy', outline: '#5C3D2E', decoration: 'freckles' },
  { id: 'duck-08', baseColor: '#C9A0FF', beakColor: '#FF8C42', wingColor: '#B88FE8', eyeStyle: 'star', accessory: 'crown', outline: '#3D3529', decoration: 'sparkle' },
  { id: 'duck-09', baseColor: '#FFE566', beakColor: '#E85D04', wingColor: '#E8C547', eyeStyle: 'happy', accessory: 'sunglasses', outline: '#3D3529', pattern: 'gradient' },
  { id: 'duck-10', baseColor: '#E8D4B8', beakColor: '#F4A261', wingColor: '#D4C4A8', eyeStyle: 'normal', accessory: 'scarf', outline: '#4A4035' },
  { id: 'duck-11', baseColor: '#F5D547', beakColor: '#FF6B35', wingColor: '#E8C547', eyeStyle: 'wink', accessory: 'party-hat', outline: '#3D3529', decoration: 'blush' },
  { id: 'duck-12', baseColor: '#FFF8E7', beakColor: '#FF8C42', wingColor: '#FFFFFF', eyeStyle: 'happy', accessory: 'chain', outline: '#2A2520', pattern: 'checkered' },
  { id: 'duck-13', baseColor: '#2D2D2D', beakColor: '#FFB347', wingColor: '#4A4A4A', eyeStyle: 'normal', accessory: 'cyber-visor', outline: '#1E3A5F', pattern: 'gradient' },
  { id: 'duck-14', baseColor: '#FFB6C8', beakColor: '#E85D04', wingColor: '#FF9BB3', eyeStyle: 'angry', accessory: 'raver-headband', outline: '#4A4035', pattern: 'stripes' },
  { id: 'duck-15', baseColor: '#7BC67E', beakColor: '#FF8C42', wingColor: '#5AAF5A', eyeStyle: 'star', accessory: 'flower', outline: '#3D3529', decoration: 'heart' },
  { id: 'duck-16', baseColor: '#6BB5FF', beakColor: '#F4A261', wingColor: '#4A9FE8', eyeStyle: 'sleepy', accessory: 'headphones', outline: '#1E3A5F', decoration: 'blush' },
  { id: 'duck-17', baseColor: '#FF9F5A', beakColor: '#FF6B35', wingColor: '#FF8547', eyeStyle: 'happy', accessory: 'mustache', outline: '#5C3D2E', pattern: 'spots' },
  { id: 'duck-18', baseColor: '#C9A0FF', beakColor: '#FFB347', wingColor: '#B88FE8', eyeStyle: 'wink', outline: '#3D3529', pattern: 'spots', decoration: 'sparkle' },
  { id: 'duck-19', baseColor: '#FFE566', beakColor: '#E85D04', wingColor: '#E8C547', eyeStyle: 'normal', accessory: 'glasses', outline: '#3D3529', pattern: 'stripes' },
  { id: 'duck-20', baseColor: '#E8D4B8', beakColor: '#FF8C42', wingColor: '#D4C4A8', eyeStyle: 'happy', accessory: 'crown', outline: '#4A4035', decoration: 'freckles' },
  { id: 'duck-21', baseColor: '#F5D547', beakColor: '#F4A261', wingColor: '#E8C547', eyeStyle: 'angry', accessory: 'sunglasses', outline: '#3D3529', pattern: 'checkered' },
  { id: 'duck-22', baseColor: '#FFF8E7', beakColor: '#E85D04', wingColor: '#FFFFFF', eyeStyle: 'star', accessory: 'cap', outline: '#2A2520', decoration: 'star' },
  { id: 'duck-23', baseColor: '#2D2D2D', beakColor: '#FF8C42', wingColor: '#4A4A4A', eyeStyle: 'happy', accessory: 'bow', outline: '#2A2520', decoration: 'blush' },
  { id: 'duck-24', baseColor: '#FFB6C8', beakColor: '#FF6B35', wingColor: '#FF9BB3', eyeStyle: 'sleepy', accessory: 'party-hat', outline: '#4A4035', pattern: 'gradient' },
  { id: 'duck-25', baseColor: '#7BC67E', beakColor: '#FFB347', wingColor: '#5AAF5A', eyeStyle: 'wink', accessory: 'punk-mohawk', outline: '#3D3529' },
  { id: 'duck-26', baseColor: '#6BB5FF', beakColor: '#FF8C42', wingColor: '#4A9FE8', eyeStyle: 'normal', accessory: 'scarf', outline: '#1E3A5F', pattern: 'stripes' },
  { id: 'duck-27', baseColor: '#FF9F5A', beakColor: '#F4A261', wingColor: '#FF8547', eyeStyle: 'happy', accessory: 'cyber-visor', outline: '#5C3D2E', decoration: 'sparkle' },
  { id: 'duck-28', baseColor: '#C9A0FF', beakColor: '#E85D04', wingColor: '#B88FE8', eyeStyle: 'angry', accessory: 'chain', outline: '#3D3529', pattern: 'checkered' },
  { id: 'duck-29', baseColor: '#FFE566', beakColor: '#FF6B35', wingColor: '#E8C547', eyeStyle: 'sleepy', accessory: 'raver-headband', outline: '#3D3529', decoration: 'heart' },
  { id: 'duck-30', baseColor: '#E8D4B8', beakColor: '#FFB347', wingColor: '#D4C4A8', eyeStyle: 'wink', accessory: 'headphones', outline: '#4A4035', pattern: 'spots' },
  { id: 'duck-31', baseColor: '#F5D547', beakColor: '#E85D04', wingColor: '#E8C547', eyeStyle: 'star', accessory: 'flower', outline: '#3D3529', pattern: 'gradient' },
  { id: 'duck-32', baseColor: '#FFF8E7', beakColor: '#FF8C42', wingColor: '#FFFFFF', eyeStyle: 'normal', accessory: 'mustache', outline: '#2A2520', decoration: 'freckles' },
  { id: 'duck-33', baseColor: '#2D2D2D', beakColor: '#F4A261', wingColor: '#4A4A4A', eyeStyle: 'happy', accessory: 'party-hat', outline: '#1E3A5F', pattern: 'spots' },
  { id: 'duck-34', baseColor: '#FFB6C8', beakColor: '#FFB347', wingColor: '#FF9BB3', eyeStyle: 'wink', accessory: 'glasses', outline: '#4A4035', decoration: 'blush' },
  { id: 'duck-35', baseColor: '#7BC67E', beakColor: '#FF6B35', wingColor: '#5AAF5A', eyeStyle: 'angry', accessory: 'crown', outline: '#3D3529', pattern: 'checkered' },
  { id: 'duck-36', baseColor: '#6BB5FF', beakColor: '#FF8C42', wingColor: '#4A9FE8', eyeStyle: 'happy', accessory: 'sunglasses', outline: '#1E3A5F', decoration: 'star' },
  { id: 'duck-37', baseColor: '#FF9F5A', beakColor: '#E85D04', wingColor: '#FF8547', eyeStyle: 'star', outline: '#5C3D2E', pattern: 'stripes', decoration: 'heart' },
  { id: 'duck-38', baseColor: '#C9A0FF', beakColor: '#F4A261', wingColor: '#B88FE8', eyeStyle: 'sleepy', accessory: 'cap', outline: '#3D3529', pattern: 'gradient' },
  { id: 'duck-39', baseColor: '#FFE566', beakColor: '#FF8C42', wingColor: '#E8C547', eyeStyle: 'angry', accessory: 'scarf', outline: '#3D3529', decoration: 'sparkle' },
  { id: 'duck-40', baseColor: '#E8D4B8', beakColor: '#FF6B35', wingColor: '#D4C4A8', eyeStyle: 'normal', accessory: 'punk-mohawk', outline: '#4A4035', pattern: 'none' },
  { id: 'duck-41', baseColor: BASE_COLORS[0], beakColor: BEAK_COLORS[2], wingColor: WING_COLORS[3], eyeStyle: EYE_STYLES[1], accessory: ACCESSORIES[10], pattern: PATTERNS[1], outline: OUTLINES[0], decoration: DECORATIONS[1] },
  { id: 'duck-42', baseColor: BASE_COLORS[3], beakColor: BEAK_COLORS[0], wingColor: WING_COLORS[2], eyeStyle: EYE_STYLES[4], accessory: ACCESSORIES[7], pattern: PATTERNS[3], outline: OUTLINES[2], decoration: DECORATIONS[3] },
  { id: 'duck-43', baseColor: BASE_COLORS[5], beakColor: BEAK_COLORS[4], wingColor: WING_COLORS[5], eyeStyle: EYE_STYLES[2], accessory: ACCESSORIES[11], pattern: PATTERNS[2], outline: OUTLINES[3] },
  { id: 'duck-44', baseColor: BASE_COLORS[7], beakColor: BEAK_COLORS[1], wingColor: WING_COLORS[6], eyeStyle: EYE_STYLES[5], accessory: ACCESSORIES[5], pattern: PATTERNS[4], outline: OUTLINES[1], decoration: DECORATIONS[4] },
  { id: 'duck-45', baseColor: BASE_COLORS[1], beakColor: BEAK_COLORS[3], wingColor: WING_COLORS[1], eyeStyle: EYE_STYLES[0], accessory: ACCESSORIES[13], pattern: PATTERNS[1], outline: OUTLINES[0], decoration: DECORATIONS[2] },
  { id: 'duck-46', baseColor: BASE_COLORS[4], beakColor: BEAK_COLORS[0], wingColor: WING_COLORS[4], eyeStyle: EYE_STYLES[3], accessory: ACCESSORIES[9], pattern: PATTERNS[0], outline: OUTLINES[4], decoration: DECORATIONS[5] },
  { id: 'duck-47', baseColor: BASE_COLORS[6], beakColor: BEAK_COLORS[2], wingColor: WING_COLORS[6], eyeStyle: EYE_STYLES[1], accessory: ACCESSORIES[12], pattern: PATTERNS[2], outline: OUTLINES[2] },
  { id: 'duck-48', baseColor: BASE_COLORS[8], beakColor: BEAK_COLORS[4], wingColor: WING_COLORS[0], eyeStyle: EYE_STYLES[2], accessory: ACCESSORIES[3], pattern: PATTERNS[3], outline: OUTLINES[1], decoration: DECORATIONS[1] },
  { id: 'duck-49', baseColor: BASE_COLORS[2], beakColor: BEAK_COLORS[1], wingColor: WING_COLORS[2], eyeStyle: EYE_STYLES[0], accessory: ACCESSORIES[8], pattern: PATTERNS[4], outline: OUTLINES[3], decoration: DECORATIONS[3] },
  { id: 'duck-50', baseColor: BASE_COLORS[9], beakColor: BEAK_COLORS[3], wingColor: WING_COLORS[3], eyeStyle: EYE_STYLES[5], accessory: ACCESSORIES[14], pattern: PATTERNS[1], outline: OUTLINES[4], decoration: DECORATIONS[4] },
];

export function getDesignById(id: string): CharacterDesign | undefined {
  return DUCK_DESIGNS.find((d) => d.id === id);
}

export function assignUniqueDesigns(participants: { id: string }[]): Map<string, string> {
  const designs = pickUnique(DUCK_DESIGNS, participants.length);
  const result = new Map<string, string>();
  participants.forEach((p, i) => {
    result.set(p.id, designs[i].id);
  });
  return result;
}

export function shuffleDesignAssignments(
  participants: { id: string; designId: string }[],
): Map<string, string> {
  const designIds = participants.map((p) => p.designId);
  const shuffled = shuffle(designIds);
  const result = new Map<string, string>();
  participants.forEach((p, i) => {
    result.set(p.id, shuffled[i]);
  });
  return result;
}
