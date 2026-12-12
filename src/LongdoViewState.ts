import {
  MapViewState,
  type MapViewStateInterface,
  type MapCameraPosition,
  MapCameraPosition as MapCameraPositionNS,
  createRandomId,
} from '@mapconductor/js-sdk-core';
import { LongdoDesign, type LongdoMapDesignType } from './LongdoDesign';

export interface LongdoViewStateInterface
  extends MapViewStateInterface<LongdoMapDesignType> {
  /** Longdo Cloud API key used to load the style/tiles. */
  readonly apiKey: string;
}

export interface LongdoViewStateParams {
  id?: string;
  /** Longdo Cloud API key. Required for the map/tiles to load. */
  apiKey?: string;
  mapDesignType?: LongdoMapDesignType;
  cameraPosition?: MapCameraPosition;
}

export class LongdoViewState
  extends MapViewState<LongdoMapDesignType>
  implements LongdoViewStateInterface {
  readonly apiKey: string;
  private _mapDesignType: LongdoMapDesignType;

  constructor({
    id = createRandomId(),
    apiKey = '',
    mapDesignType = LongdoDesign.Normal,
    cameraPosition = MapCameraPositionNS.Default,
  }: LongdoViewStateParams = {}) {
    super({ id, cameraPosition });
    this.apiKey = apiKey;
    this._mapDesignType = mapDesignType;
  }

  override get mapDesignType(): LongdoMapDesignType {
    return this._mapDesignType;
  }

  override set mapDesignType(value: LongdoMapDesignType) {
    this._mapDesignType = value;
    // Applied live by the controller; the view does not rebuild the map.
    const controller = this.attachedMapController as { setMapDesignType?: (design: LongdoMapDesignType) => void } | null;
    controller?.setMapDesignType?.(value);
    // Tells a view that only redraws on tracked changes (Vue) that the design
    // changed. Optional call: a js-sdk-core without it (0.5.0) simply has no listener.
    this.notifyMapDesignTypeChanged?.();
  }

  // Called by LongdoView when controller is initialized

  // Called by LongdoView when camera position changes

  // If zoom/bearing/tilt are all 0, treat as position-only update (matches Android/iOS behavior)
}
