import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '30s',
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<2000'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:5500/';

export default function () {
  const response = http.get(BASE_URL);
  check(response, {
    'website returns HTTP 200': (r) => r.status === 200,
    'response contains HTML': (r) =>
      String(r.headers['Content-Type'] || '').includes('text/html') ||
      String(r.body || '').toLowerCase().includes('<html'),
    'response body is not empty': (r) => Boolean(r.body && r.body.length > 0),
  });
  sleep(1);
}
