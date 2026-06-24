import { describe, expect, test } from "bun:test";

import { rowsToGeoJson } from "./geojson-transform";
import { HttpError } from "../../../shared/errors";

const header = ["name", "lat", "lng", "population"];

describe("rowsToGeoJson", () => {
  test("maps rows to point features in lng,lat order", () => {
    const result = rowsToGeoJson(
      [header, ["Moscow", "55.75", "37.61", "12655050"]],
      1000,
    );

    expect(result.features).toHaveLength(1);
    expect(result.features[0].geometry.coordinates).toEqual([37.61, 55.75]);
    expect(result.features[0].properties.population).toBe(12655050);
  });

  test("skips rows with blank coordinates", () => {
    const result = rowsToGeoJson(
      [header, ["Ghost", "", "", "0"], ["Berlin", "52.52", "13.405", "3645000"]],
      1000,
    );

    expect(result.features).toHaveLength(1);
    expect(result.features[0].properties.name).toBe("Berlin");
  });

  test("rejects csv without lat and lng columns", () => {
    expect(() =>
      rowsToGeoJson(
        [
          ["name", "value"],
          ["foo", "1"],
        ],
        1000,
      ),
    ).toThrow(HttpError);
  });
});
