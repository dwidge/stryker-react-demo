export const fetchMessage = (): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Hello from the async world!");
    }, 1000);
  });
};
