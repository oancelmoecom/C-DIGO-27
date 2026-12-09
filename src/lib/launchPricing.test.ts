import test from 'node:test';
import assert from 'node:assert/strict';
import {LAUNCH_CONFIG} from '../config/launchConfig';
import {
  buildCheckoutHref,
  formatBrasiliaDateTime,
  formatBrl,
  getOfferPhase,
  getOfferState,
} from './launchPricing';

test('formatBrl formats cents into Brazilian currency', () => {
  assert.equal(formatBrl(4700), 'R$ 47,00');
  assert.equal(formatBrl(9700), 'R$ 97,00');
  assert.equal(formatBrl(19700), 'R$ 197,00');
});

test('formatBrasiliaDateTime formats America/Fortaleza timestamps accurately', () => {
  assert.equal(formatBrasiliaDateTime('2026-12-31T00:00:00-03:00'), '31/12/2026 às 00h');
  assert.equal(formatBrasiliaDateTime('2027-01-07T00:00:00-03:00'), '07/01/2027 às 00h');
});

test('getOfferPhase transitions accurately across UTC-03:00 boundaries', () => {
  const beforeLaunch = new Date('2026-12-30T23:59:59-03:00');
  const launchStart = new Date('2026-12-31T00:00:00-03:00');
  const midLaunch = new Date('2027-01-03T12:00:00-03:00');
  const launchEnd = new Date('2027-01-07T00:00:00-03:00');

  assert.equal(getOfferPhase(LAUNCH_CONFIG, beforeLaunch), 'pre_launch');
  assert.equal(getOfferPhase(LAUNCH_CONFIG, launchStart), 'launch');
  assert.equal(getOfferPhase(LAUNCH_CONFIG, midLaunch), 'launch');
  assert.equal(getOfferPhase(LAUNCH_CONFIG, launchEnd), 'regular');
});

test('getOfferState blocks early checkout before launch when allowPreLaunchPurchase is false', () => {
  assert.equal(LAUNCH_CONFIG.allowPreLaunchPurchase, true);
  const config = {
    ...LAUNCH_CONFIG,
    allowPreLaunchPurchase: false,
    launchCheckoutUrl: 'https://pay.cakto.com.br/launch-47',
    regularCheckoutUrl: 'https://pay.cakto.com.br/regular-97',
  };

  const preLaunch = getOfferState(config, new Date('2026-12-15T10:00:00-03:00'));
  assert.equal(preLaunch.phase, 'pre_launch');
  assert.equal(preLaunch.canPurchase, false);
  assert.equal(preLaunch.activePriceFormatted, 'R$ 47,00');

  const duringLaunch = getOfferState(config, new Date('2027-01-02T10:00:00-03:00'));
  assert.equal(duringLaunch.phase, 'launch');
  assert.equal(duringLaunch.canPurchase, true);
  assert.equal(duringLaunch.activePriceFormatted, 'R$ 47,00');
  assert.equal(duringLaunch.rawCheckoutUrl, 'https://pay.cakto.com.br/launch-47');
  assert.equal(duringLaunch.showPostLaunchNotice, true);

  const afterLaunch = getOfferState(config, new Date('2027-01-07T00:00:00-03:00'));
  assert.equal(afterLaunch.phase, 'regular');
  assert.equal(afterLaunch.canPurchase, true);
  assert.equal(afterLaunch.activePriceFormatted, 'R$ 97,00');
  assert.equal(afterLaunch.rawCheckoutUrl, 'https://pay.cakto.com.br/regular-97');
  assert.equal(afterLaunch.showPostLaunchNotice, false);
});

test('reference price R$ 197,00 is hidden unless explicitly confirmed', () => {
  const unconfirmed = getOfferState(
    {...LAUNCH_CONFIG, referencePriceConfirmed: false},
    new Date('2027-01-01T12:00:00-03:00'),
  );
  assert.equal(unconfirmed.showReferencePrice, false);

  const confirmed = getOfferState(
    {...LAUNCH_CONFIG, referencePriceConfirmed: true},
    new Date('2027-01-01T12:00:00-03:00'),
  );
  assert.equal(confirmed.showReferencePrice, true);
  assert.equal(confirmed.referencePriceFormatted, 'R$ 197,00');
});

test('buildCheckoutHref preserves allowed UTM params and drops unauthorized params', () => {
  const href = buildCheckoutHref(
    'https://pay.cakto.com.br/codigo27',
    '?utm_source=instagram&utm_campaign=lancamento&token=secret123&src=bio',
  );
  assert.equal(
    href,
    'https://pay.cakto.com.br/codigo27?utm_source=instagram&utm_campaign=lancamento&src=bio',
  );
  assert.equal(buildCheckoutHref('', '?utm_source=instagram'), null);
  assert.equal(buildCheckoutHref('javascript:alert(1)', '?utm_source=ig'), null);
});
