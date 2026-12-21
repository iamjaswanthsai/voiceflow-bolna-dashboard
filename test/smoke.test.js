import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.DEMO_MODE = 'true';
process.env.BOLNA_API_KEY = 'demo_key';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(root, f), 'utf-8');

test('buildAgentPayload produces a Bolna agent config with defaults', async () => {
  const { buildAgentPayload } = await import('../server/services/bolna.js');
  const payload = buildAgentPayload({ system_prompt: 'Qualify with BANT.' });
  assert.equal(payload.agent_config.agent_name, 'LeadQualifier-Sarah');
  assert.equal(payload.agent_config.tasks[0].task_type, 'conversation');
  assert.equal(
    payload.agent_config.tasks[0].tools_config.transcriber.provider,
    'deepgram'
  );
  assert.equal(payload.agent_prompts.task_1.system_prompt, 'Qualify with BANT.');
});

test('buildAgentPayload honours overrides', async () => {
  const { buildAgentPayload } = await import('../server/services/bolna.js');
  const payload = buildAgentPayload({
    agent_name: 'TestAgent',
    welcome_message: 'Hello!',
    webhook_url: 'https://example.invalid/api/webhook/bolna',
  });
  assert.equal(payload.agent_config.agent_name, 'TestAgent');
  assert.equal(payload.agent_config.agent_welcome_message, 'Hello!');
  assert.match(payload.agent_config.webhook_url, /webhook\/bolna$/);
});

test('demo mode Bolna calls are simulated, not networked', async () => {
  const { createAgent, makeCall } = await import('../server/services/bolna.js');
  const agent = await createAgent({});
  assert.match(agent.agent_id, /^demo_agent_/);
  const call = await makeCall('demo_agent_001', '+10000000000');
  assert.match(call.execution_id, /^demo_exec_/);
  assert.equal(call.status, 'queued');
});

test('render.yaml does not embed a Bolna API key value', () => {
  const yaml = read('render.yaml');
  assert.match(yaml, /- key: BOLNA_API_KEY\s*\n\s+sync: false/);
  assert.doesNotMatch(yaml, /- key: BOLNA_API_KEY\s*\n\s+value:/);
});

test('.gitignore covers SQLite database and sidecar files', () => {
  const ignore = read('.gitignore');
  for (const pattern of ['*.db', '*.db-wal', '*.db-shm', '.env']) {
    assert.ok(ignore.includes(pattern), `missing ${pattern}`);
  }
  assert.equal(existsSync(join(root, 'server/db/voiceflow.db-wal')), false);
  assert.equal(existsSync(join(root, 'server/db/voiceflow.db-shm')), false);
});

test('schema defines core tables', () => {
  const schema = read('server/db/schema.sql').toLowerCase();
  for (const table of ['campaigns', 'leads', 'call_logs', 'agent_config']) {
    assert.ok(schema.includes(table), `schema missing ${table}`);
  }
});

test('package.json exposes test/build/start scripts', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.match(pkg.scripts.test, /node --test/);
  assert.ok(pkg.scripts.build);
  assert.ok(pkg.scripts.start);
});

test('README documents limitations and makes no unverified metric claims', () => {
  const readme = read('README.md');
  assert.match(readme, /Limitations & Security Notes/);
  assert.match(readme, /No authentication/);
  assert.doesNotMatch(readme, /2,500x|90% reduction|35-50%/);
});

test('LICENSE names the copyright holder', () => {
  assert.match(read('LICENSE'), /Copyright \(c\) 2026 Jaswanth Sai Rajavarapu/);
});
