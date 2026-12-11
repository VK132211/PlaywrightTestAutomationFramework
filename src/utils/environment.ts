import profiles from '../../config/environments.json';

type EnvironmentName = keyof typeof profiles.environments;
const selectedName = (process.env.TEST_ENV ?? 'QA').toUpperCase() as EnvironmentName;
const selectedEnvironment = profiles.environments[selectedName];

if (!selectedEnvironment) {
  throw new Error(
    `Unknown TEST_ENV "${selectedName}". Choose ${Object.keys(profiles.environments).join(', ')}.`,
  );
}

export const environment = {
  ...selectedEnvironment,
  url: process.env.BASE_URL ?? selectedEnvironment.url,
  apiUrl: process.env.API_URL ?? selectedEnvironment.apiUrl,
};
