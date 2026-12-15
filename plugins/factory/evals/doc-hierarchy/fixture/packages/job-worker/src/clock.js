let fixed = null;

export const clock = {
  now() {
    return fixed ?? Date.now();
  },
};

export function setClockForTests(value) {
  fixed = value;
}
