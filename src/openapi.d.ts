/* eslint-disable */
// This file was auto-generated. Do not edit manually.
// To update, run the error generation script again.

import type { TypedRequestHandlers as ImportedTypedRequestHandlers } from '@map-colonies/openapi-express-types';
export type paths = {
  '/records': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Create a record
     * @description Creates a layer with its first revision, version 1.0, as the current revision. If `productId` and `productType` belong to a deleted layer, that layer is ingested again instead: it starts its next ingestion cycle from version 1.0, sets the provided tilesets, and its links are replaced by the given ones.
     */
    post: operations['createRecord'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/records/search': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Search records
     * @description Records that match all the given values, in no particular order. Deleted layers match too. The `next` link, requested with its `method` and `body`, returns the next page. Pages don't repeat or skip records.
     */
    post: operations['searchRecords'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/records/{layerId}': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    /**
     * Get a record
     * @description The layer with its current revision, tilesets and links. The current revision isn't necessarily the highest version, for example after a rollback. A deleted layer is returned with the revision that was current when it was deleted. A layer without revisions is not found.
     */
    get: operations['getRecord'];
    put?: never;
    post?: never;
    /**
     * Delete a record
     * @description Marks the layer as deleted. It stays readable and searchable, can't be changed, and can be ingested again with `POST /records`. A published layer can't be deleted.
     */
    delete: operations['deleteRecord'];
    options?: never;
    head?: never;
    /**
     * Update a record
     * @description Changes to revision fields create a revision with the next minor version, which becomes the current revision. It keeps the current revision's `ingestionDateUTC`. Changes to `productStatus` alone, or values equal to the current ones, do not create a revision. A deleted layer can't be changed.
     */
    patch: operations['updateRecord'];
    trace?: never;
  };
  '/records/{layerId}/revisions': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Create a record revision
     * @description Creates a revision with the next major version and makes it the record's current revision. The record's links are unchanged. With a new `displayPath`, the new revision is served from new tilesets, and earlier revisions keep theirs. A deleted layer can't get new revisions.
     */
    post: operations['createRecordRevision'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/layers': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List layers */
    get: operations['listLayers'];
    put?: never;
    /** Create a layer */
    post: operations['createLayer'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/layers/{layerId}': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    /** Get a layer */
    get: operations['getLayer'];
    put?: never;
    post?: never;
    /**
     * Delete a layer
     * @description Permanently removes the layer with its revisions, tilesets and links.
     */
    delete: operations['deleteLayer'];
    options?: never;
    head?: never;
    /**
     * Update a layer
     * @description A deleted layer can't be changed.
     */
    patch: operations['updateLayer'];
    trace?: never;
  };
  '/revisions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List revisions
     * @description Sorted by ingestion cycle and version, newest first.
     */
    get: operations['listRevisions'];
    put?: never;
    /**
     * Create a revision
     * @description Creates a revision and makes it the layer's current revision. A deleted layer can't get new revisions.
     */
    post: operations['createRevision'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/revisions/{revisionId}': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Revision's identifier */
        revisionId: components['parameters']['RevisionIdPath'];
      };
      cookie?: never;
    };
    /** Get a revision */
    get: operations['getRevision'];
    put?: never;
    post?: never;
    /**
     * Delete a revision
     * @description Permanently removes the revision. A layer's current revision, the revision it can roll back to, the first revision of its current ingestion cycle, and a revision a tileset is valid from can't be removed. Revisions of a deleted layer can't be changed or removed.
     */
    delete: operations['deleteRevision'];
    options?: never;
    head?: never;
    /**
     * Update a revision
     * @description Edits the revision in place, without creating a new revision. Revisions of a deleted layer can't be changed or removed.
     */
    patch: operations['updateRevision'];
    trace?: never;
  };
  '/tilesets': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List tilesets
     * @description Every tileset, including those that only earlier revisions are served from.
     */
    get: operations['listTilesets'];
    put?: never;
    /**
     * Create a tileset
     * @description A deleted layer's tilesets can't be created, changed or removed.
     */
    post: operations['createTileset'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/tilesets/{tilesetId}': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Tileset's identifier */
        tilesetId: components['parameters']['TilesetIdPath'];
      };
      cookie?: never;
    };
    /** Get a tileset */
    get: operations['getTileset'];
    put?: never;
    post?: never;
    /**
     * Delete a tileset
     * @description Permanently removes the tileset. A tileset the current revision, or the revision it can roll back to, is served from can't be removed. A deleted layer's tilesets can't be created, changed or removed.
     */
    delete: operations['deleteTileset'];
    options?: never;
    head?: never;
    /**
     * Update a tileset
     * @description A deleted layer's tilesets can't be created, changed or removed.
     */
    patch: operations['updateTileset'];
    trace?: never;
  };
  '/links': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** List links */
    get: operations['listLinks'];
    put?: never;
    /**
     * Create a link
     * @description A deleted layer's links can't be created, changed or removed.
     */
    post: operations['createLink'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/links/{linkId}': {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Link's identifier */
        linkId: components['parameters']['LinkIdPath'];
      };
      cookie?: never;
    };
    /** Get a link */
    get: operations['getLink'];
    put?: never;
    post?: never;
    /**
     * Delete a link
     * @description Permanently removes the link. A deleted layer's links can't be created, changed or removed.
     */
    delete: operations['deleteLink'];
    options?: never;
    head?: never;
    /**
     * Update a link
     * @description A deleted layer's links can't be created, changed or removed.
     */
    patch: operations['updateLink'];
    trace?: never;
  };
};
export type webhooks = Record<string, never>;
export type components = {
  schemas: {
    /**
     * Format: uuid
     * @description Layer's identifier
     * @example c52d8189-7e07-456a-8c6b-53859523c3e9
     */
    LayerId: string;
    Point2D: number[];
    /**
     * @example [
     *       -180,
     *       -90,
     *       180,
     *       90
     *     ]
     */
    BBox: number[];
    /**
     * @description GeoJSON Polygon
     * @example {
     *       "type": "Polygon",
     *       "coordinates": [
     *         [
     *           [
     *             -180,
     *             -90
     *           ],
     *           [
     *             180,
     *             -90
     *           ],
     *           [
     *             180,
     *             90
     *           ],
     *           [
     *             -180,
     *             90
     *           ],
     *           [
     *             -180,
     *             -90
     *           ]
     *         ]
     *       ]
     *     }
     */
    Polygon: {
      /** @enum {string} */
      type: 'Polygon';
      coordinates: components['schemas']['Point2D'][][];
      bbox?: components['schemas']['BBox'];
    };
    /**
     * @description GeoJSON MultiPolygon
     * @example {
     *       "type": "MultiPolygon",
     *       "coordinates": [
     *         [
     *           [
     *             [
     *               -180,
     *               -90
     *             ],
     *             [
     *               0,
     *               -90
     *             ],
     *             [
     *               0,
     *               90
     *             ],
     *             [
     *               -180,
     *               90
     *             ],
     *             [
     *               -180,
     *               -90
     *             ]
     *           ]
     *         ],
     *         [
     *           [
     *             [
     *               0,
     *               -90
     *             ],
     *             [
     *               180,
     *               -90
     *             ],
     *             [
     *               180,
     *               90
     *             ],
     *             [
     *               0,
     *               90
     *             ],
     *             [
     *               0,
     *               -90
     *             ]
     *           ]
     *         ]
     *       ]
     *     }
     */
    MultiPolygon: {
      /** @enum {string} */
      type: 'MultiPolygon';
      coordinates: components['schemas']['Point2D'][][][];
      bbox?: components['schemas']['BBox'];
    };
    Footprint: components['schemas']['Polygon'] | components['schemas']['MultiPolygon'];
    /**
     * @description Layer's external identifier, must start with a letter and contain only letters, numbers and underscores
     * @example BLUE_MARBLE
     */
    ProductId: string;
    /**
     * @description Layer's type, list of raster product types
     * @enum {string}
     */
    ProductType:
      | 'Orthophoto'
      | 'OrthophotoHistory'
      | 'OrthophotoBest'
      | 'RasterMap'
      | 'RasterMapBest'
      | 'RasterAid'
      | 'RasterAidBest'
      | 'RasterVector'
      | 'RasterVectorBest';
    /**
     * @description Layer's record type, only supports 'RECORD_RASTER'
     * @enum {string}
     */
    Type: 'RECORD_RASTER';
    /**
     * @description Layer's publication status
     * @enum {string}
     */
    ProductStatus: 'PUBLISHED' | 'UNPUBLISHED' | 'BEING_DELETED';
    /** @description Layer's external name */
    ProductName: string;
    /** @description Layer's sub type */
    ProductSubType: string;
    /** @description Layer's description */
    Description: string;
    /**
     * @description Layer's producer name default to 'IDFMU'
     * @default IDFMU
     */
    ProducerName: string;
    /** @description Permitted roles, value must be between 0 and 100 */
    Classification: string;
    /** @description List of layer's regions */
    Regions: string[];
    /** @description Layer sensors list */
    Sensors: string[];
    /** @description Layer's keywords */
    Keywords: string[];
    Scale: number;
    /**
     * @description Geo-system id
     * @enum {string}
     */
    Srs: '4326';
    /**
     * @description Geo-system name
     * @enum {string}
     */
    SrsName: 'WGS84GEO';
    /**
     * @description Layer transparency, might be 'TRANSPARENT' or 'OPAQUE'
     * @enum {string}
     */
    Transparency: 'TRANSPARENT' | 'OPAQUE';
    /**
     * Format: date-time
     * @description Oldest imaging date
     */
    ImagingTimeBeginUTC: string;
    /**
     * Format: date-time
     * @description Latest imaging date
     */
    ImagingTimeEndUTC: string;
    /**
     * Format: double
     * @description Max resolution of layer in degrees/pixel
     */
    MaxResolutionDeg: number;
    /**
     * Format: double
     * @description Min resolution of layer in degrees/pixel
     */
    MinResolutionDeg: number;
    /**
     * Format: double
     * @description Max (rounded) resolution of layer in meters/pixel
     */
    MaxResolutionMeter: number;
    /**
     * Format: double
     * @description Min (rounded) resolution of layer in meters/pixel
     */
    MinResolutionMeter: number;
    /**
     * Format: double
     * @description Max horizontal accuracy of layer in meters
     */
    MaxHorizontalAccuracyCE90: number;
    /**
     * Format: double
     * @description Min horizontal accuracy of layer in meters
     */
    MinHorizontalAccuracyCE90: number;
    /**
     * Format: uuid
     * @description Path segment under which the tiles are served
     */
    DisplayPath: string;
    /**
     * @description Media type of the served tiles
     * @enum {string}
     */
    TileMimeFormat: 'image/png' | 'image/jpeg';
    /**
     * @description Image format of the stored tiles
     * @enum {string}
     */
    TileOutputFormat: 'PNG' | 'JPEG';
    /** @description Number of zoom levels above the highest stored one that are served by upscaling */
    UpscaleZoomLevels: number;
    /**
     * @description Tiling grid
     * @enum {string}
     */
    Grid: 'WorldCRS84';
    /** @description Tiling grids of the tileset. When omitted, the service serving the tiles uses its default grids. */
    Grids: components['schemas']['Grid'][];
    /**
     * @description Path of the tiles, relative to the file system storage root
     * @example output/tiles
     */
    FsSubPath: string;
    /** @description File system storage parameters */
    FsStorageParams: {
      subPath: components['schemas']['FsSubPath'];
    };
    /** @description File system storage */
    FsTilesetStorageCreate: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      storageProvider: 'FS';
      storageParams: components['schemas']['FsStorageParams'];
    };
    /** @description S3 bucket that holds the tiles, following S3 bucket naming rules */
    S3Bucket: string;
    /** @description S3 storage parameters */
    S3StorageParams: {
      bucket: components['schemas']['S3Bucket'];
    };
    /** @description S3 storage */
    S3TilesetStorageCreate: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      storageProvider: 'S3';
      storageParams: components['schemas']['S3StorageParams'];
    };
    /**
     * @description Full Redis key prefix
     * @example BLUE_MARBLE-Orthophoto-redis_WorldCRS84
     */
    RedisPrefix: string;
    /**
     * Format: int32
     * @description Time to live, in seconds
     * @example 86400
     */
    RedisTtl: number;
    /** @description Redis storage parameters */
    RedisStorageParamsCreate: {
      prefix: components['schemas']['RedisPrefix'];
      ttl?: components['schemas']['RedisTtl'];
    };
    /** @description Redis storage */
    RedisTilesetStorageCreate: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      storageProvider: 'REDIS';
      storageParams: components['schemas']['RedisStorageParamsCreate'];
    };
    /** @description Where the tiles are stored. When omitted, the service serving the tiles uses its default storage. */
    TilesetStorageCreate:
      | components['schemas']['FsTilesetStorageCreate']
      | components['schemas']['S3TilesetStorageCreate']
      | components['schemas']['RedisTilesetStorageCreate'];
    /** @description A tileset of a new record. Storage providers are unique within a record, and at most one tileset has no storage. A display path can't be used by another layer. */
    RecordTilesetCreate: {
      displayPath: components['schemas']['DisplayPath'];
      tileMimeFormat: components['schemas']['TileMimeFormat'];
      tileOutputFormat: components['schemas']['TileOutputFormat'];
      upscaleZoomLevels?: components['schemas']['UpscaleZoomLevels'];
      grids?: components['schemas']['Grids'];
      storage?: components['schemas']['TilesetStorageCreate'];
    };
    /**
     * @description Kind of link
     * @enum {string}
     */
    LinkType:
      'LEGEND_DOC' | 'LEGEND_IMG' | 'THUMBNAIL_S' | 'THUMBNAIL_M' | 'THUMBNAIL_L' | 'WMTS' | 'WMS' | 'WFS' | 'WMTS_KVP' | 'WMTS_BASE' | 'WMS_BASE';
    /**
     * @description http(s) URL
     * @example https://tiles.example.com/wmts/1.0.0/WMTSCapabilities.xml
     */
    Url: string;
    /**
     * @description Link's description
     * @example WMTS capabilities
     */
    LinkDescription: string;
    /** @description A link of a new record. URLs are unique within a record, and a record has at most one link of each type. */
    RecordLinkCreate: {
      linkType: components['schemas']['LinkType'];
      url: components['schemas']['Url'];
      description?: components['schemas']['LinkDescription'];
    };
    /** @description `srs` defaults to 4326 and `srsName` to WGS84GEO. The service sets `ingestionDateUTC`, `updateDateUTC` and the version, 1.0. The pair `productId` and `productType` is unique across records, case-insensitively. A pair of a deleted layer ingests that layer again. `imagingTimeBeginUTC` ≤ `imagingTimeEndUTC` ≤ now, `maxResolutionDeg` ≤ `minResolutionDeg`, `maxResolutionMeter` ≤ `minResolutionMeter` and `maxHorizontalAccuracyCE90` ≤ `minHorizontalAccuracyCE90`. */
    RecordCreateProperties: {
      productId: components['schemas']['ProductId'];
      productType: components['schemas']['ProductType'];
      recordType: components['schemas']['Type'];
      productStatus: components['schemas']['ProductStatus'];
      productName: components['schemas']['ProductName'];
      productSubType?: components['schemas']['ProductSubType'];
      description?: components['schemas']['Description'];
      producerName?: components['schemas']['ProducerName'];
      classification: components['schemas']['Classification'];
      regions: components['schemas']['Regions'];
      sensors: components['schemas']['Sensors'];
      keywords?: components['schemas']['Keywords'];
      scale?: components['schemas']['Scale'];
      srs?: components['schemas']['Srs'];
      srsName?: components['schemas']['SrsName'];
      transparency: components['schemas']['Transparency'];
      imagingTimeBeginUTC: components['schemas']['ImagingTimeBeginUTC'];
      imagingTimeEndUTC: components['schemas']['ImagingTimeEndUTC'];
      maxResolutionDeg: components['schemas']['MaxResolutionDeg'];
      minResolutionDeg: components['schemas']['MinResolutionDeg'];
      maxResolutionMeter: components['schemas']['MaxResolutionMeter'];
      minResolutionMeter: components['schemas']['MinResolutionMeter'];
      maxHorizontalAccuracyCE90: components['schemas']['MaxHorizontalAccuracyCE90'];
      minHorizontalAccuracyCE90: components['schemas']['MinHorizontalAccuracyCE90'];
      tilesets: components['schemas']['RecordTilesetCreate'][];
      links: components['schemas']['RecordLinkCreate'][];
    };
    /** @description A new record. The provided `id` is used as the layer's identifier, and generated if omitted. The footprint is a valid Polygon or MultiPolygon. */
    RecordCreate: {
      /** @enum {string} */
      type: 'Feature';
      id?: components['schemas']['LayerId'];
      geometry: components['schemas']['Footprint'];
      properties: components['schemas']['RecordCreateProperties'];
    };
    /**
     * Format: int64
     * @description Major part of the layer's version
     */
    ProductVersionMajor: number;
    /** @description Minor part of the layer's version */
    ProductVersionMinor: number;
    /**
     * @description Revision's state, set by the service. `ACTIVE`: the layer's current revision. `SUPERSEDED`: replaced by a later revision. `REVERTED`: undone by a rollback. `DELETED`: deleted when it was current.
     * @enum {string}
     */
    RevisionState: 'ACTIVE' | 'SUPERSEDED' | 'REVERTED' | 'DELETED';
    /** @description Ingestion cycle the revision belongs to. A layer's first ingestion is cycle 1. Ingesting a deleted layer again starts the next cycle, with versions starting again at 1.0. A version is unique within its cycle. */
    IngestionCycle: number;
    /**
     * Format: date-time
     * @description Ingestion date (UTC)
     */
    IngestionDateUTC: string;
    /**
     * Format: date-time
     * @description Last update date (UTC)
     */
    UpdateDateUTC: string;
    /** @description Layer's sub type */
    ProductSubTypeNullable: string | null;
    /** @description Layer's description */
    DescriptionNullable: string | null;
    /** @description Layer's producer name */
    ProducerNameNullable: string | null;
    /** @description Keyword */
    Keyword: string;
    /** @description Layer's keywords */
    KeywordsNullable: components['schemas']['Keyword'][] | null;
    /** @description Layer's scale denominator */
    ScaleNullable: number | null;
    /**
     * Format: uuid
     * @description Tileset's identifier
     */
    TilesetId: string;
    /**
     * Format: uuid
     * @description Revision from which the tileset is used. It serves that revision and later ones, until a tileset of the same storage provider replaces it.
     */
    SinceRevisionId: string;
    /** @description Number of zoom levels above the highest stored one that are served by upscaling */
    UpscaleZoomLevelsNullable: number | null;
    /** @description Tiling grids of the tileset. Null when not set, and the service serving the tiles uses its default grids. */
    GridsNullable: components['schemas']['Grid'][] | null;
    /** @description File system storage */
    FsTilesetStorage: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      storageProvider: 'FS';
      storageParams: components['schemas']['FsStorageParams'];
    };
    /** @description S3 storage */
    S3TilesetStorage: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      storageProvider: 'S3';
      storageParams: components['schemas']['S3StorageParams'];
    };
    /**
     * Format: int32
     * @description Time to live, in seconds
     * @example 86400
     */
    RedisTtlNullable: number | null;
    /** @description Redis storage parameters */
    RedisStorageParams: {
      prefix: components['schemas']['RedisPrefix'];
      ttl: components['schemas']['RedisTtlNullable'];
    };
    /** @description Redis storage */
    RedisTilesetStorage: {
      /**
       * @description discriminator enum property added by openapi-typescript
       * @enum {string}
       */
      storageProvider: 'REDIS';
      storageParams: components['schemas']['RedisStorageParams'];
    };
    /** @description Where the tiles are stored. Absent when not set, and the service serving the tiles uses its default storage. */
    TilesetStorage:
      components['schemas']['FsTilesetStorage'] | components['schemas']['S3TilesetStorage'] | components['schemas']['RedisTilesetStorage'];
    /** @description Where and how a layer's tiles are stored. */
    Tileset: {
      id: components['schemas']['TilesetId'];
      layerId: components['schemas']['LayerId'];
      sinceRevisionId: components['schemas']['SinceRevisionId'];
      displayPath: components['schemas']['DisplayPath'];
      tileMimeFormat: components['schemas']['TileMimeFormat'];
      tileOutputFormat: components['schemas']['TileOutputFormat'];
      upscaleZoomLevels: components['schemas']['UpscaleZoomLevelsNullable'];
      grids: components['schemas']['GridsNullable'];
      storage?: components['schemas']['TilesetStorage'];
    };
    /**
     * Format: uuid
     * @description Link's identifier
     */
    LinkId: string;
    /**
     * @description Link's description
     * @example WMTS capabilities
     */
    LinkDescriptionNullable: string | null;
    /** @description A service or document URL of a layer */
    Link: {
      id: components['schemas']['LinkId'];
      layerId: components['schemas']['LayerId'];
      linkType: components['schemas']['LinkType'];
      url: components['schemas']['Url'];
      description: components['schemas']['LinkDescriptionNullable'];
    };
    RecordProperties: {
      productId: components['schemas']['ProductId'];
      productType: components['schemas']['ProductType'];
      recordType: components['schemas']['Type'];
      productStatus: components['schemas']['ProductStatus'];
      productVersionMajor: components['schemas']['ProductVersionMajor'];
      productVersionMinor: components['schemas']['ProductVersionMinor'];
      revisionState: components['schemas']['RevisionState'];
      ingestionCycle: components['schemas']['IngestionCycle'];
      ingestionDateUTC: components['schemas']['IngestionDateUTC'];
      updateDateUTC: components['schemas']['UpdateDateUTC'];
      productName: components['schemas']['ProductName'];
      productSubType: components['schemas']['ProductSubTypeNullable'];
      description: components['schemas']['DescriptionNullable'];
      producerName: components['schemas']['ProducerNameNullable'];
      classification: components['schemas']['Classification'];
      regions: components['schemas']['Regions'];
      sensors: components['schemas']['Sensors'];
      keywords: components['schemas']['KeywordsNullable'];
      scale: components['schemas']['ScaleNullable'];
      srs: components['schemas']['Srs'];
      srsName: components['schemas']['SrsName'];
      transparency: components['schemas']['Transparency'];
      imagingTimeBeginUTC: components['schemas']['ImagingTimeBeginUTC'];
      imagingTimeEndUTC: components['schemas']['ImagingTimeEndUTC'];
      maxResolutionDeg: components['schemas']['MaxResolutionDeg'];
      minResolutionDeg: components['schemas']['MinResolutionDeg'];
      maxResolutionMeter: components['schemas']['MaxResolutionMeter'];
      minResolutionMeter: components['schemas']['MinResolutionMeter'];
      maxHorizontalAccuracyCE90: components['schemas']['MaxHorizontalAccuracyCE90'];
      minHorizontalAccuracyCE90: components['schemas']['MinHorizontalAccuracyCE90'];
      /** @description Tilesets the current revision is served from */
      tilesets: components['schemas']['Tileset'][];
      links: components['schemas']['Link'][];
    };
    /** @description A layer as a GeoJSON Feature, with the fields of its current revision, its tilesets and its links. `id` is the layer id and `geometry` is the current revision's footprint. */
    Record: {
      /** @enum {string} */
      type: 'Feature';
      id: components['schemas']['LayerId'];
      geometry: components['schemas']['Footprint'];
      properties: components['schemas']['RecordProperties'];
    };
    ErrorMessage: {
      message: string;
      /** @description Present only outside production. */
      stacktrace?: string;
    };
    /**
     * @description Maximum number of items in the page
     * @default 100
     */
    Limit: number;
    /** @description Paging cursor, as given in a `next` link. Pass it unchanged. Its content is not part of the API. */
    Cursor: string;
    /** @description A record matches when it matches every given value. Fields match by equality, and `productId` matches case-insensitively. Arrays (`regions`, `sensors`, `keywords`) match when they hold all the given items, in any order. `footprint` matches by geometric equality. `displayPath`, `tileOutputFormat` and `tileMimeFormat` match when any of the current revision's tilesets matches. An empty filter matches every record. `cursor` comes from the `next` link's body. Pass it unchanged, with the same filters. The last page has no `next` link. */
    RecordSearch: {
      id?: components['schemas']['LayerId'];
      productId?: components['schemas']['ProductId'];
      productType?: components['schemas']['ProductType'];
      recordType?: components['schemas']['Type'];
      productStatus?: components['schemas']['ProductStatus'];
      productVersionMajor?: components['schemas']['ProductVersionMajor'];
      productVersionMinor?: components['schemas']['ProductVersionMinor'];
      revisionState?: components['schemas']['RevisionState'];
      ingestionCycle?: components['schemas']['IngestionCycle'];
      ingestionDateUTC?: components['schemas']['IngestionDateUTC'];
      updateDateUTC?: components['schemas']['UpdateDateUTC'];
      productName?: components['schemas']['ProductName'];
      productSubType?: components['schemas']['ProductSubType'];
      description?: components['schemas']['Description'];
      producerName?: components['schemas']['ProducerName'];
      classification?: components['schemas']['Classification'];
      regions?: components['schemas']['Regions'];
      sensors?: components['schemas']['Sensors'];
      keywords?: components['schemas']['Keywords'];
      scale?: components['schemas']['Scale'];
      srs?: components['schemas']['Srs'];
      srsName?: components['schemas']['SrsName'];
      transparency?: components['schemas']['Transparency'];
      imagingTimeBeginUTC?: components['schemas']['ImagingTimeBeginUTC'];
      imagingTimeEndUTC?: components['schemas']['ImagingTimeEndUTC'];
      maxResolutionDeg?: components['schemas']['MaxResolutionDeg'];
      minResolutionDeg?: components['schemas']['MinResolutionDeg'];
      maxResolutionMeter?: components['schemas']['MaxResolutionMeter'];
      minResolutionMeter?: components['schemas']['MinResolutionMeter'];
      maxHorizontalAccuracyCE90?: components['schemas']['MaxHorizontalAccuracyCE90'];
      minHorizontalAccuracyCE90?: components['schemas']['MinHorizontalAccuracyCE90'];
      footprint?: components['schemas']['Footprint'];
      displayPath?: components['schemas']['DisplayPath'];
      tileOutputFormat?: components['schemas']['TileOutputFormat'];
      tileMimeFormat?: components['schemas']['TileMimeFormat'];
      limit?: components['schemas']['Limit'];
      cursor?: components['schemas']['Cursor'];
    };
    /** @description Number of items in this page */
    NumberReturned: number;
    /** @description A link to a related resource, such as the next page. `method` and `body` describe the request that follows the link. `body` is null for GET. */
    PageLink: {
      /** Format: uri-reference */
      href: string;
      /** @example next */
      rel: string;
      /** @example application/json */
      type: string;
      /** @enum {string} */
      method: 'GET' | 'POST';
      /** @description Request body to send when following the link (POST only) */
      body: Record<string, never> | null;
    };
    /** @description Links to related resources, such as the next page */
    PageLinks: components['schemas']['PageLink'][];
    RecordCollection: {
      /** @enum {string} */
      type: 'FeatureCollection';
      features: components['schemas']['Record'][];
      numberReturned: components['schemas']['NumberReturned'];
      links: components['schemas']['PageLinks'];
    };
    /** @description Only these fields change through a record. Other revision fields change with a new revision. */
    RecordPatchProperties: {
      productStatus?: components['schemas']['ProductStatus'];
      classification?: components['schemas']['Classification'];
      productName?: components['schemas']['ProductName'];
      productSubType?: components['schemas']['ProductSubTypeNullable'];
      description?: components['schemas']['DescriptionNullable'];
      producerName?: components['schemas']['ProducerNameNullable'];
      regions?: components['schemas']['Regions'];
      scale?: components['schemas']['ScaleNullable'];
      keywords?: components['schemas']['KeywordsNullable'];
    };
    /** @description Changes to a record, as a JSON Merge Patch: its publication status and the editable metadata of its current revision. */
    RecordPatch: {
      properties?: components['schemas']['RecordPatchProperties'];
    };
    /** @description The service sets the version to one above the highest major version in the layer's ingestion cycle that wasn't reverted, with minor version 0. Fields keep their values from the current revision except fields that are provided. With a provided `tilesets.displayPath`, the new revision is served from new tilesets with that display path, their other fields are copied from the current tilesets. Without it, the new revision is served from the current tilesets. */
    RecordRevisionCreateProperties: {
      productName: components['schemas']['ProductName'];
      productSubType?: components['schemas']['ProductSubType'];
      description?: components['schemas']['Description'];
      producerName?: components['schemas']['ProducerName'];
      classification: components['schemas']['Classification'];
      regions: components['schemas']['Regions'];
      sensors: components['schemas']['Sensors'];
      keywords?: components['schemas']['Keywords'];
      scale?: components['schemas']['Scale'];
      imagingTimeBeginUTC: components['schemas']['ImagingTimeBeginUTC'];
      imagingTimeEndUTC: components['schemas']['ImagingTimeEndUTC'];
      maxResolutionDeg: components['schemas']['MaxResolutionDeg'];
      minResolutionDeg: components['schemas']['MinResolutionDeg'];
      maxResolutionMeter: components['schemas']['MaxResolutionMeter'];
      minResolutionMeter: components['schemas']['MinResolutionMeter'];
      maxHorizontalAccuracyCE90: components['schemas']['MaxHorizontalAccuracyCE90'];
      minHorizontalAccuracyCE90: components['schemas']['MinHorizontalAccuracyCE90'];
      /** @description New tilesets for the new revision, with a new display path */
      tilesets?: {
        displayPath: components['schemas']['DisplayPath'];
      };
    };
    /** @description A new revision of a record. The footprint is a valid Polygon or MultiPolygon. */
    RecordRevisionCreate: {
      /** @enum {string} */
      type: 'Feature';
      geometry: components['schemas']['Footprint'];
      properties: components['schemas']['RecordRevisionCreateProperties'];
    };
    /**
     * Format: uuid
     * @description Revision's identifier
     */
    RevisionId: string;
    RevisionProperties: {
      layerId: components['schemas']['LayerId'];
      productVersionMajor: components['schemas']['ProductVersionMajor'];
      productVersionMinor: components['schemas']['ProductVersionMinor'];
      revisionState: components['schemas']['RevisionState'];
      ingestionCycle: components['schemas']['IngestionCycle'];
      ingestionDateUTC: components['schemas']['IngestionDateUTC'];
      updateDateUTC: components['schemas']['UpdateDateUTC'];
      productName: components['schemas']['ProductName'];
      productSubType: components['schemas']['ProductSubTypeNullable'];
      description: components['schemas']['DescriptionNullable'];
      producerName: components['schemas']['ProducerNameNullable'];
      classification: components['schemas']['Classification'];
      regions: components['schemas']['Regions'];
      sensors: components['schemas']['Sensors'];
      keywords: components['schemas']['KeywordsNullable'];
      scale: components['schemas']['ScaleNullable'];
      srs: components['schemas']['Srs'];
      srsName: components['schemas']['SrsName'];
      transparency: components['schemas']['Transparency'];
      imagingTimeBeginUTC: components['schemas']['ImagingTimeBeginUTC'];
      imagingTimeEndUTC: components['schemas']['ImagingTimeEndUTC'];
      maxResolutionDeg: components['schemas']['MaxResolutionDeg'];
      minResolutionDeg: components['schemas']['MinResolutionDeg'];
      maxResolutionMeter: components['schemas']['MaxResolutionMeter'];
      minResolutionMeter: components['schemas']['MinResolutionMeter'];
      maxHorizontalAccuracyCE90: components['schemas']['MaxHorizontalAccuracyCE90'];
      minHorizontalAccuracyCE90: components['schemas']['MinHorizontalAccuracyCE90'];
    };
    /** @description A version of a layer's metadata, as a GeoJSON Feature whose geometry is the footprint */
    Revision: {
      /** @enum {string} */
      type: 'Feature';
      id: components['schemas']['RevisionId'];
      geometry: components['schemas']['Footprint'];
      properties: components['schemas']['RevisionProperties'];
    };
    /** @description A layer's identity and publication status */
    Layer: {
      id: components['schemas']['LayerId'];
      productId: components['schemas']['ProductId'];
      productType: components['schemas']['ProductType'];
      recordType: components['schemas']['Type'];
      productStatus: components['schemas']['ProductStatus'];
    };
    LayerList: {
      items: components['schemas']['Layer'][];
      numberReturned: components['schemas']['NumberReturned'];
      links: components['schemas']['PageLinks'];
    };
    /** @description A new layer. The provided `id` is used as the layer's identifier, and generated if omitted. The pair `productId` and `productType` is unique across layers, case-insensitively. */
    LayerCreate: {
      id?: components['schemas']['LayerId'];
      productId: components['schemas']['ProductId'];
      productType: components['schemas']['ProductType'];
      recordType: components['schemas']['Type'];
      productStatus: components['schemas']['ProductStatus'];
    };
    /** @description `productId` and `productType` are immutable. */
    LayerPatch: {
      productStatus?: components['schemas']['ProductStatus'];
    };
    RevisionCollection: {
      /** @enum {string} */
      type: 'FeatureCollection';
      features: components['schemas']['Revision'][];
      numberReturned: components['schemas']['NumberReturned'];
      links: components['schemas']['PageLinks'];
    };
    /** @description `srs` defaults to 4326 and `srsName` to WGS84GEO. The service sets `ingestionDateUTC` and `updateDateUTC`. `imagingTimeBeginUTC` ≤ `imagingTimeEndUTC` ≤ now, `maxResolutionDeg` ≤ `minResolutionDeg`, `maxResolutionMeter` ≤ `minResolutionMeter` and `maxHorizontalAccuracyCE90` ≤ `minHorizontalAccuracyCE90`. */
    RevisionCreateProperties: {
      layerId: components['schemas']['LayerId'];
      productName: components['schemas']['ProductName'];
      productSubType?: components['schemas']['ProductSubType'];
      description?: components['schemas']['Description'];
      producerName?: components['schemas']['ProducerName'];
      classification: components['schemas']['Classification'];
      regions: components['schemas']['Regions'];
      sensors: components['schemas']['Sensors'];
      keywords?: components['schemas']['Keywords'];
      scale?: components['schemas']['Scale'];
      srs?: components['schemas']['Srs'];
      srsName?: components['schemas']['SrsName'];
      transparency: components['schemas']['Transparency'];
      imagingTimeBeginUTC: components['schemas']['ImagingTimeBeginUTC'];
      imagingTimeEndUTC: components['schemas']['ImagingTimeEndUTC'];
      maxResolutionDeg: components['schemas']['MaxResolutionDeg'];
      minResolutionDeg: components['schemas']['MinResolutionDeg'];
      maxResolutionMeter: components['schemas']['MaxResolutionMeter'];
      minResolutionMeter: components['schemas']['MinResolutionMeter'];
      maxHorizontalAccuracyCE90: components['schemas']['MaxHorizontalAccuracyCE90'];
      minHorizontalAccuracyCE90: components['schemas']['MinHorizontalAccuracyCE90'];
    };
    /** @description A revision of an existing layer. The footprint is a valid Polygon or MultiPolygon. The service sets the version: 1.0 for the layer's first revision, otherwise one above the highest major version in the layer's ingestion cycle that wasn't reverted, with minor version 0. */
    RevisionCreate: {
      /** @enum {string} */
      type: 'Feature';
      geometry: components['schemas']['Footprint'];
      properties: components['schemas']['RevisionCreateProperties'];
    };
    /** @description After the changes, `imagingTimeBeginUTC` ≤ `imagingTimeEndUTC` ≤ now, `maxResolutionDeg` ≤ `minResolutionDeg`, `maxResolutionMeter` ≤ `minResolutionMeter` and `maxHorizontalAccuracyCE90` ≤ `minHorizontalAccuracyCE90`. */
    RevisionPatchProperties: {
      productName?: components['schemas']['ProductName'];
      productSubType?: components['schemas']['ProductSubTypeNullable'];
      description?: components['schemas']['DescriptionNullable'];
      producerName?: components['schemas']['ProducerNameNullable'];
      classification?: components['schemas']['Classification'];
      regions?: components['schemas']['Regions'];
      sensors?: components['schemas']['Sensors'];
      keywords?: components['schemas']['KeywordsNullable'];
      scale?: components['schemas']['ScaleNullable'];
      imagingTimeBeginUTC?: components['schemas']['ImagingTimeBeginUTC'];
      imagingTimeEndUTC?: components['schemas']['ImagingTimeEndUTC'];
      maxResolutionDeg?: components['schemas']['MaxResolutionDeg'];
      minResolutionDeg?: components['schemas']['MinResolutionDeg'];
      maxResolutionMeter?: components['schemas']['MaxResolutionMeter'];
      minResolutionMeter?: components['schemas']['MinResolutionMeter'];
      maxHorizontalAccuracyCE90?: components['schemas']['MaxHorizontalAccuracyCE90'];
      minHorizontalAccuracyCE90?: components['schemas']['MinHorizontalAccuracyCE90'];
    };
    /** @description Changes to a revision, as a JSON Merge Patch. */
    RevisionPatch: {
      properties?: components['schemas']['RevisionPatchProperties'];
    };
    /**
     * @description Storage the tiles are kept in
     * @enum {string}
     */
    StorageProvider: 'FS' | 'S3' | 'REDIS';
    TilesetList: {
      items: components['schemas']['Tileset'][];
      numberReturned: components['schemas']['NumberReturned'];
      links: components['schemas']['PageLinks'];
    };
    /** @description A new tileset, used from `sinceRevisionId` on (default: the layer's current revision) until a tileset of the same storage provider replaces it. This includes later revisions without a tileset of that storage provider. A revision has at most one tileset per storage provider, and at most one without storage. A display path can't be used by another layer. */
    TilesetCreate: {
      layerId: components['schemas']['LayerId'];
      sinceRevisionId?: components['schemas']['SinceRevisionId'];
      displayPath: components['schemas']['DisplayPath'];
      tileMimeFormat: components['schemas']['TileMimeFormat'];
      tileOutputFormat: components['schemas']['TileOutputFormat'];
      upscaleZoomLevels?: components['schemas']['UpscaleZoomLevels'];
      grids?: components['schemas']['Grids'];
      storage?: components['schemas']['TilesetStorageCreate'];
    };
    /** @description Changes to Redis storage parameters */
    RedisStorageParamsPatch: {
      prefix?: components['schemas']['RedisPrefix'];
      ttl?: components['schemas']['RedisTtlNullable'];
    };
    /** @description Changes to the storage parameters of the tileset's storage provider */
    TilesetStorageParamsPatch:
      components['schemas']['FsStorageParams'] | components['schemas']['S3StorageParams'] | components['schemas']['RedisStorageParamsPatch'];
    /** @description Changes to the tileset's storage */
    TilesetStoragePatch: {
      storageParams: components['schemas']['TilesetStorageParamsPatch'];
    };
    /** @description `storage.storageProvider` and `sinceRevisionId` are immutable, and storage can't be added to a tileset without storage. `storage.storageParams` holds parameters of the tileset's storage provider only, and merges into the current values. A tileset used by several revisions changes for all of them. A display path can't be used by another layer. */
    TilesetPatch: {
      storage?: components['schemas']['TilesetStoragePatch'];
      displayPath?: components['schemas']['DisplayPath'];
      tileMimeFormat?: components['schemas']['TileMimeFormat'];
      tileOutputFormat?: components['schemas']['TileOutputFormat'];
      upscaleZoomLevels?: components['schemas']['UpscaleZoomLevelsNullable'];
      grids?: components['schemas']['GridsNullable'];
    };
    LinkList: {
      items: components['schemas']['Link'][];
      numberReturned: components['schemas']['NumberReturned'];
      links: components['schemas']['PageLinks'];
    };
    /** @description URLs are unique within a layer, and a layer has at most one link of each type. */
    LinkCreate: {
      layerId: components['schemas']['LayerId'];
      linkType: components['schemas']['LinkType'];
      url: components['schemas']['Url'];
      description?: components['schemas']['LinkDescription'];
    };
    /** @description URLs are unique within a layer, and a layer has at most one link of each type. */
    LinkPatch: {
      linkType?: components['schemas']['LinkType'];
      url?: components['schemas']['Url'];
      description?: components['schemas']['LinkDescriptionNullable'];
    };
  };
  responses: {
    /** @description Created */
    RecordCreated: {
      headers: {
        Location: components['headers']['Location'];
        [name: string]: unknown;
      };
      content: {
        'application/geo+json': components['schemas']['Record'];
      };
    };
    /** @description Bad Request */
    BadRequest: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ErrorMessage'];
      };
    };
    /** @description Conflict */
    Conflict: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ErrorMessage'];
      };
    };
    /** @description Payload Too Large */
    PayloadTooLarge: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ErrorMessage'];
      };
    };
    /** @description Unsupported Media Type */
    UnsupportedMediaType: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ErrorMessage'];
      };
    };
    /** @description Unprocessable Entity */
    UnprocessableEntity: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ErrorMessage'];
      };
    };
    /** @description Internal Server Error */
    InternalServerError: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ErrorMessage'];
      };
    };
    /** @description OK */
    RecordCollection: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/geo+json': components['schemas']['RecordCollection'];
      };
    };
    /** @description OK */
    Record: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/geo+json': components['schemas']['Record'];
      };
    };
    /** @description Not Found */
    NotFound: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ErrorMessage'];
      };
    };
    /** @description No Content */
    NoContent: {
      headers: {
        [name: string]: unknown;
      };
      content?: never;
    };
    /** @description Created */
    RevisionCreated: {
      headers: {
        Location: components['headers']['Location'];
        [name: string]: unknown;
      };
      content: {
        'application/geo+json': components['schemas']['Revision'];
      };
    };
    /** @description OK */
    LayerList: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['LayerList'];
      };
    };
    /** @description Created */
    LayerCreated: {
      headers: {
        Location: components['headers']['Location'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['Layer'];
      };
    };
    /** @description OK */
    Layer: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['Layer'];
      };
    };
    /** @description OK */
    RevisionCollection: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/geo+json': components['schemas']['RevisionCollection'];
      };
    };
    /** @description OK */
    Revision: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/geo+json': components['schemas']['Revision'];
      };
    };
    /** @description OK */
    TilesetList: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['TilesetList'];
      };
    };
    /** @description Created */
    TilesetCreated: {
      headers: {
        Location: components['headers']['Location'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['Tileset'];
      };
    };
    /** @description OK */
    Tileset: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['Tileset'];
      };
    };
    /** @description OK */
    LinkList: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['LinkList'];
      };
    };
    /** @description Created */
    LinkCreated: {
      headers: {
        Location: components['headers']['Location'];
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['Link'];
      };
    };
    /** @description OK */
    Link: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['Link'];
      };
    };
  };
  parameters: {
    /** @description Layer's identifier */
    LayerIdPath: components['schemas']['LayerId'];
    /** @description Matched case-insensitively */
    ProductIdQuery: components['schemas']['ProductId'];
    ProductTypeQuery: components['schemas']['ProductType'];
    ProductStatusQuery: components['schemas']['ProductStatus'];
    /** @description Maximum number of items in the page */
    Limit: components['schemas']['Limit'];
    /** @description Paging cursor, as given in a `next` link. Pass it unchanged. Its content is not part of the API. Valid only with the filters and sort it was issued for. The last page has no `next` link. */
    Cursor: components['schemas']['Cursor'];
    LayerIdQuery: components['schemas']['LayerId'];
    ProductVersionMajorQuery: components['schemas']['ProductVersionMajor'];
    ProductVersionMinorQuery: components['schemas']['ProductVersionMinor'];
    RevisionStateQuery: components['schemas']['RevisionState'];
    IngestionCycleQuery: components['schemas']['IngestionCycle'];
    /** @description Revision's identifier */
    RevisionIdPath: components['schemas']['RevisionId'];
    StorageProviderQuery: components['schemas']['StorageProvider'];
    /** @description Tilesets the revision is served from */
    RevisionIdQuery: components['schemas']['RevisionId'];
    SinceRevisionIdQuery: components['schemas']['SinceRevisionId'];
    /** @description Tileset's identifier */
    TilesetIdPath: components['schemas']['TilesetId'];
    LinkTypeQuery: components['schemas']['LinkType'];
    /** @description Link's identifier */
    LinkIdPath: components['schemas']['LinkId'];
  };
  requestBodies: never;
  headers: {
    /** @description URL of the created resource */
    Location: string;
  };
  pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
  createRecord: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['RecordCreate'];
      };
    };
    responses: {
      201: components['responses']['RecordCreated'];
      400: components['responses']['BadRequest'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      422: components['responses']['UnprocessableEntity'];
      500: components['responses']['InternalServerError'];
    };
  };
  searchRecords: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['RecordSearch'];
      };
    };
    responses: {
      200: components['responses']['RecordCollection'];
      400: components['responses']['BadRequest'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      500: components['responses']['InternalServerError'];
    };
  };
  getRecord: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: components['responses']['Record'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      500: components['responses']['InternalServerError'];
    };
  };
  deleteRecord: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      204: components['responses']['NoContent'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      500: components['responses']['InternalServerError'];
    };
  };
  updateRecord: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/merge-patch+json': components['schemas']['RecordPatch'];
      };
    };
    responses: {
      200: components['responses']['Record'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      422: components['responses']['UnprocessableEntity'];
      500: components['responses']['InternalServerError'];
    };
  };
  createRecordRevision: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['RecordRevisionCreate'];
      };
    };
    responses: {
      201: components['responses']['RevisionCreated'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      422: components['responses']['UnprocessableEntity'];
      500: components['responses']['InternalServerError'];
    };
  };
  listLayers: {
    parameters: {
      query?: {
        /** @description Matched case-insensitively */
        productId?: components['parameters']['ProductIdQuery'];
        productType?: components['parameters']['ProductTypeQuery'];
        productStatus?: components['parameters']['ProductStatusQuery'];
        /** @description Maximum number of items in the page */
        limit?: components['parameters']['Limit'];
        /** @description Paging cursor, as given in a `next` link. Pass it unchanged. Its content is not part of the API. Valid only with the filters and sort it was issued for. The last page has no `next` link. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: components['responses']['LayerList'];
      400: components['responses']['BadRequest'];
      500: components['responses']['InternalServerError'];
    };
  };
  createLayer: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['LayerCreate'];
      };
    };
    responses: {
      201: components['responses']['LayerCreated'];
      400: components['responses']['BadRequest'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      500: components['responses']['InternalServerError'];
    };
  };
  getLayer: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: components['responses']['Layer'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      500: components['responses']['InternalServerError'];
    };
  };
  deleteLayer: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      204: components['responses']['NoContent'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      500: components['responses']['InternalServerError'];
    };
  };
  updateLayer: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Layer's identifier */
        layerId: components['parameters']['LayerIdPath'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/merge-patch+json': components['schemas']['LayerPatch'];
      };
    };
    responses: {
      200: components['responses']['Layer'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      500: components['responses']['InternalServerError'];
    };
  };
  listRevisions: {
    parameters: {
      query?: {
        layerId?: components['parameters']['LayerIdQuery'];
        productVersionMajor?: components['parameters']['ProductVersionMajorQuery'];
        productVersionMinor?: components['parameters']['ProductVersionMinorQuery'];
        revisionState?: components['parameters']['RevisionStateQuery'];
        ingestionCycle?: components['parameters']['IngestionCycleQuery'];
        /** @description Maximum number of items in the page */
        limit?: components['parameters']['Limit'];
        /** @description Paging cursor, as given in a `next` link. Pass it unchanged. Its content is not part of the API. Valid only with the filters and sort it was issued for. The last page has no `next` link. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: components['responses']['RevisionCollection'];
      400: components['responses']['BadRequest'];
      500: components['responses']['InternalServerError'];
    };
  };
  createRevision: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['RevisionCreate'];
      };
    };
    responses: {
      201: components['responses']['RevisionCreated'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      422: components['responses']['UnprocessableEntity'];
      500: components['responses']['InternalServerError'];
    };
  };
  getRevision: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Revision's identifier */
        revisionId: components['parameters']['RevisionIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: components['responses']['Revision'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      500: components['responses']['InternalServerError'];
    };
  };
  deleteRevision: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Revision's identifier */
        revisionId: components['parameters']['RevisionIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      204: components['responses']['NoContent'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      500: components['responses']['InternalServerError'];
    };
  };
  updateRevision: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Revision's identifier */
        revisionId: components['parameters']['RevisionIdPath'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/merge-patch+json': components['schemas']['RevisionPatch'];
      };
    };
    responses: {
      200: components['responses']['Revision'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      422: components['responses']['UnprocessableEntity'];
      500: components['responses']['InternalServerError'];
    };
  };
  listTilesets: {
    parameters: {
      query?: {
        layerId?: components['parameters']['LayerIdQuery'];
        storageProvider?: components['parameters']['StorageProviderQuery'];
        /** @description Tilesets the revision is served from */
        revisionId?: components['parameters']['RevisionIdQuery'];
        sinceRevisionId?: components['parameters']['SinceRevisionIdQuery'];
        /** @description Maximum number of items in the page */
        limit?: components['parameters']['Limit'];
        /** @description Paging cursor, as given in a `next` link. Pass it unchanged. Its content is not part of the API. Valid only with the filters and sort it was issued for. The last page has no `next` link. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: components['responses']['TilesetList'];
      400: components['responses']['BadRequest'];
      500: components['responses']['InternalServerError'];
    };
  };
  createTileset: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['TilesetCreate'];
      };
    };
    responses: {
      201: components['responses']['TilesetCreated'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      422: components['responses']['UnprocessableEntity'];
      500: components['responses']['InternalServerError'];
    };
  };
  getTileset: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Tileset's identifier */
        tilesetId: components['parameters']['TilesetIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: components['responses']['Tileset'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      500: components['responses']['InternalServerError'];
    };
  };
  deleteTileset: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Tileset's identifier */
        tilesetId: components['parameters']['TilesetIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      204: components['responses']['NoContent'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      500: components['responses']['InternalServerError'];
    };
  };
  updateTileset: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Tileset's identifier */
        tilesetId: components['parameters']['TilesetIdPath'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/merge-patch+json': components['schemas']['TilesetPatch'];
      };
    };
    responses: {
      200: components['responses']['Tileset'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      422: components['responses']['UnprocessableEntity'];
      500: components['responses']['InternalServerError'];
    };
  };
  listLinks: {
    parameters: {
      query?: {
        layerId?: components['parameters']['LayerIdQuery'];
        linkType?: components['parameters']['LinkTypeQuery'];
        /** @description Maximum number of items in the page */
        limit?: components['parameters']['Limit'];
        /** @description Paging cursor, as given in a `next` link. Pass it unchanged. Its content is not part of the API. Valid only with the filters and sort it was issued for. The last page has no `next` link. */
        cursor?: components['parameters']['Cursor'];
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: components['responses']['LinkList'];
      400: components['responses']['BadRequest'];
      500: components['responses']['InternalServerError'];
    };
  };
  createLink: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['LinkCreate'];
      };
    };
    responses: {
      201: components['responses']['LinkCreated'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      500: components['responses']['InternalServerError'];
    };
  };
  getLink: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Link's identifier */
        linkId: components['parameters']['LinkIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: components['responses']['Link'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      500: components['responses']['InternalServerError'];
    };
  };
  deleteLink: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Link's identifier */
        linkId: components['parameters']['LinkIdPath'];
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      204: components['responses']['NoContent'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      500: components['responses']['InternalServerError'];
    };
  };
  updateLink: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Link's identifier */
        linkId: components['parameters']['LinkIdPath'];
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/merge-patch+json': components['schemas']['LinkPatch'];
      };
    };
    responses: {
      200: components['responses']['Link'];
      400: components['responses']['BadRequest'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      413: components['responses']['PayloadTooLarge'];
      415: components['responses']['UnsupportedMediaType'];
      500: components['responses']['InternalServerError'];
    };
  };
}
export type TypedRequestHandlers = ImportedTypedRequestHandlers<paths, operations>;
