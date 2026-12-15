const events = [];

export const log = {
  event(name, fields = {}) {
    events.push({ name, ...fields });
  },
};

export function recordedEvents() {
  return events;
}
