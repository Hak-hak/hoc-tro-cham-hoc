import { Question } from '../types';
import { MATH_MCQ_QUESTIONS } from './mathMcq';
import { MATH_ESSAY_QUESTIONS } from './mathEssay';

export const MATH_QUESTIONS: Question[] = [...MATH_MCQ_QUESTIONS, ...MATH_ESSAY_QUESTIONS];
