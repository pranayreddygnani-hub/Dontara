import { RulerLesson, StoryCard } from '../types';
import { CORE_LESSON_FRAMES, LessonFrameEntry } from './lessonFramesCore';
import { WORLD_LESSON_FRAMES } from './lessonFramesWorld';

export const ALL_LESSON_FRAMES: Record<string, LessonFrameEntry> = {
  ...CORE_LESSON_FRAMES,
  ...WORLD_LESSON_FRAMES,
};

export function attachLessonFrames(lesson: RulerLesson): RulerLesson {
  const frame = ALL_LESSON_FRAMES[lesson.id];
  if (!frame) return lesson;

  // Guard against double-wrapping
  if (lesson.cards[0]?.kind === 'prologue') {
    return lesson;
  }

  const firstCard = lesson.cards[0];
  const lastCard = lesson.cards[lesson.cards.length - 1];

  const prologueCard: StoryCard = {
    id: `${lesson.id}-prologue`,
    kind: 'prologue',
    heading: frame.prologue.heading,
    body: frame.prologue.body,
    imageUrl: lesson.portraitUrl || firstCard?.imageUrl,
    svgSceneId: !lesson.portraitUrl && !firstCard?.imageUrl ? firstCard?.svgSceneId : undefined,
    caption: frame.prologue.caption,
  };

  const epilogueCard: StoryCard = {
    id: `${lesson.id}-epilogue`,
    kind: 'epilogue',
    heading: frame.epilogue.heading,
    body: frame.epilogue.body,
    imageUrl: lastCard?.imageUrl || lesson.portraitUrl,
    svgSceneId: !lastCard?.imageUrl && !lesson.portraitUrl ? lastCard?.svgSceneId : undefined,
    caption: frame.epilogue.caption,
  };

  return {
    ...lesson,
    cards: [prologueCard, ...lesson.cards, epilogueCard],
  };
}
