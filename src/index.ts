// The framework-independent half of the Longdo provider: controller, overlay
// renderers, layers, designs and view state. A UI binding (`vue-for-longdo`,
// `react-for-longdo`) adds only its map view component on top. See VUE_PORT.md.
//
// Moved out of react-for-longdo without changes, except that the React view
// and `useLongdoViewState` (a React hook) stay with the React binding.
export { LongdoProvider } from './LongdoProvider';
export { LongdoViewController } from './LongdoViewController';
export { LongdoDesign } from './LongdoDesign';
export { LongdoViewState } from './LongdoViewState';
export type { LongdoMapDesignType } from './LongdoDesign';
export type { LongdoViewStateInterface, LongdoViewStateParams } from './LongdoViewState';
export type { LongdoConfig } from './LongdoProvider';
export { ZoomAltitudeConverter } from './zoom/ZoomAltitudeConverter';

// Longdo renders through the Longdo Map API3, which loads MapLibre GL JS (and its
// Web Worker) itself from api.longdo.com. Consumers do not need to configure a
// MapLibre worker URL. `loadLongdo` is exported for advanced use (e.g. preloading
// the script); the map components load it on demand.
export { loadLongdo } from './longdoApi';
