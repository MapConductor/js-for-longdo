// React Native から安全に読める入口。地図の描画実装（Longdo Map API3）を含まない。
//
// ルートの barrel は Longdo Map API3（内部で MapLibre GL JS を読み込む）を静的に
// 引き込む。ブラウザ向けバンドラなら問題ないが、Metro/Hermes はこれを即時評価するため、
// React Native に存在しないブラウザのグローバル（window / document）で落ちる。
// react-for-longdo の `./state`（reactnative-for-longdo が使う）はここを re-export する。
// react-for-maplibre / react-for-arcgis の state.ts と同じ取り決め。
export { LongdoDesign, type LongdoMapDesignType } from './LongdoDesign';
export {
  LongdoViewState,
  type LongdoViewStateInterface,
  type LongdoViewStateParams,
} from './LongdoViewState';
