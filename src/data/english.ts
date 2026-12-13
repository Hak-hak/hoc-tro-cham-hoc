import { Question } from '../types';
import { ENGLISH_PART_B1 } from './englishPartB1';
import { ENGLISH_PART_B2 } from './englishPartB2';
import { ENGLISH_PART_C_PRACTICE } from './englishPractice';
import { ENGLISH_NEW } from './englishNew';

export const ENGLISH_QUESTIONS: Question[] = [
  ...ENGLISH_PART_B1,
  ...ENGLISH_PART_B2,
  ...ENGLISH_PART_C_PRACTICE,
  ...ENGLISH_NEW,
];
