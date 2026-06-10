// Stub aliased in for optional drei deps we never use (hls.js video textures).
// Provides the named bindings drei references so the bundle resolves cleanly,
// while contributing virtually nothing to the output.
export const Events: Record<string, string> = {};
export class ErrorTypes {}
export class ErrorDetails {}
export default class HlsStub {
  static isSupported() {
    return false;
  }
}
