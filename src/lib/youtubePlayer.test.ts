import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeProgressPercent,
  extractYouTubeVideoId,
  formatVideoTime,
} from './youtubePlayer';

test('extractYouTubeVideoId parses standard and short YouTube URLs', () => {
  assert.equal(extractYouTubeVideoId('https://youtu.be/8_1Z0XqKDnA'), '8_1Z0XqKDnA');
  assert.equal(
    extractYouTubeVideoId('https://youtu.be/8_1Z0XqKDnA?si=abc123'),
    '8_1Z0XqKDnA',
  );
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/watch?v=8_1Z0XqKDnA'),
    '8_1Z0XqKDnA',
  );
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/embed/8_1Z0XqKDnA'),
    '8_1Z0XqKDnA',
  );
  assert.equal(extractYouTubeVideoId('8_1Z0XqKDnA'), '8_1Z0XqKDnA');
  assert.equal(extractYouTubeVideoId('https://example.com/video'), null);
  assert.equal(extractYouTubeVideoId(''), null);
});

test('formatVideoTime formats seconds accurately', () => {
  assert.equal(formatVideoTime(0), '00:00');
  assert.equal(formatVideoTime(-5), '00:00');
  assert.equal(formatVideoTime(Number.NaN), '00:00');
  assert.equal(formatVideoTime(9), '00:09');
  assert.equal(formatVideoTime(65), '01:05');
  assert.equal(formatVideoTime(3661), '1:01:01');
});

test('computeProgressPercent clamps safely between 0 and 100', () => {
  assert.equal(computeProgressPercent(0, 0), 0);
  assert.equal(computeProgressPercent(-2, 100), 0);
  assert.equal(computeProgressPercent(45, 90), 50);
  assert.equal(computeProgressPercent(120, 90), 100);
});
