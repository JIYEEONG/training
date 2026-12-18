// Run with node --test tests/weekly.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const files = ['learning-calendar', 'picture-book', 'bank', 'roadmap', 'weekly'];
const source = files.map(name => fs.readFileSync(path.join(__dirname, '..', name + '.js'), 'utf8')).join('\n');
const {calendar, weekly, roadmap} = vm.runInNewContext(
  source + '\n;({calendar: LEARNING_CALENDAR, weekly: WEEKLY, roadmap: ROADMAP})'
);

test('First visit starts on the Monday of the current Seoul week', () => {
  const start = calendar.defaultStart();
  assert.equal(new Date(start).getUTCDay(), 1);
  assert.equal(calendar.safeWeek(start), 1);
  assert.equal(calendar.weekFor(start, start + 7 * 86400000), 2);
});

for (const [version, mode] of ['initial', 'updated'].entries()) {
  test(mode + ' plan has six playable, distinct assignments every week', () => {
    const slots = new Set();
    for (let n = 1; n <= 12; n++) {
      const tasks = weekly.groups(n, mode, {}).flatMap(group => group.tasks);
      const units = roadmap[version].slice(2 * n - 2, 2 * n);
      assert.equal(tasks.length, 6);
      assert.equal(new Set(tasks.map(t => t.match.id)).size, 6);
      tasks.forEach(({match, slot}, index) => {
        const unit = units[Math.floor(index / 3)];
        const planned = unit.items[index % 3];
        assert.equal(match.skill, planned.id.split('-')[0]);
        assert.equal(match.code, unit.area);
        assert.equal(match.level, 'ABC'.indexOf(planned.level) + 1);
        assert.equal(weekly.question(match.id), match);
        assert.ok(match.prompt && match.visual && match.feedback && match.options[match.correct]);
        slots.add(slot);
      });
    }
    assert.equal(slots.size, 72);
  });
}

test('Previous submissions keep their original slot and question', () => {
  const slot = '7-0-0-O1-B-02';
  const task = weekly.groups(7, 'initial', {[slot]: 'done'})[0].tasks[0];
  assert.equal(task.match.id, 'BG-O2-01');
  assert.equal(task.entry, 'done');
});
