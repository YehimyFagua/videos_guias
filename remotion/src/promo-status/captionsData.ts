import alignedTokens from './captionsAligned.json';

export interface CaptionToken {
  word: string;
  startFrame: number;
  endFrame: number;
}

export interface CaptionGroup {
  id: number;
  startFrame: number;
  endFrame: number;
  tokens: CaptionToken[];
}

const ALL_TOKENS = alignedTokens as CaptionToken[];

function groupTokens(tokens: CaptionToken[]): CaptionGroup[] {
  const groups: CaptionGroup[] = [];
  let cursor = 0;

  while (cursor < tokens.length) {
    // Determine contiguous phrase run (break on silence gaps > 5 frames)
    let phraseEnd = cursor + 1;
    while (phraseEnd < tokens.length) {
      const prev = tokens[phraseEnd - 1];
      const next = tokens[phraseEnd];
      if (next.startFrame - prev.endFrame > 5) {
        break;
      }
      phraseEnd += 1;
    }

    // Split that phrase cleanly into 2-3 word chunks (1 only for digitaliza.com.co)
    let pos = cursor;
    while (pos < phraseEnd) {
      const rem = phraseEnd - pos;
      let take = Math.min(3, rem);

      if (tokens[pos].word === 'digitaliza.com.co') {
        take = 1;
      } else if (take >= 2 && tokens[pos + 1].word === 'digitaliza.com.co') {
        take = 1;
      } else if (take === 3 && tokens[pos + 2].word === 'digitaliza.com.co') {
        take = 2;
      } else if (rem === 4) {
        take = 2;
      }

      const slice = tokens.slice(pos, pos + take);
      const startFrame = slice[0].startFrame;
      const rawEnd = slice[slice.length - 1].endFrame;
      const nextStart = tokens[pos + take]?.startFrame ?? rawEnd + 16;
      const endFrame = Math.min(rawEnd + 6, Math.max(rawEnd, nextStart - 1));

      groups.push({
        id: groups.length,
        startFrame,
        endFrame,
        tokens: slice,
      });
      pos += take;
    }

    cursor = phraseEnd;
  }

  return groups;
}

export const CAPTION_GROUPS = groupTokens(ALL_TOKENS);
