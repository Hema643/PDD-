
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '1m', target: 10 },
    { duration: '1m', target: 20 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'],
  },
};

const BASE_URL = __ENV.BASE_URL ||
  'http://127.0.0.1:5500';

export default function () {
  const response = http.get(`${BASE_URL}/index.html`);

  check(response, {
    'website returns HTTP 200': (r) => r.status === 200,
    'website contains project title': (r) =>
      r.body.includes('Bus Stop Crowd Level Indicator'),
    'website response is not empty': (r) =>
      r.body.length > 0,
  });

  sleep(1);
}
