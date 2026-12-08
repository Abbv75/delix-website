import { NextRequest, NextResponse } from "next/server";

function decodePolyline(encoded: string): [number, number][] {
  const points: [number, number][] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < encoded.length) {
    let shift = 0;
    let result = 0;
    let byte: number;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += dlat;

    shift = 0;
    result = 0;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += dlng;

    points.push([lat / 1e5, lng / 1e5]);
  }

  return points;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const originLat = searchParams.get("origin_lat");
  const originLng = searchParams.get("origin_lng");
  const destLat = searchParams.get("destination_lat");
  const destLng = searchParams.get("destination_lng");

  if (!originLat || !originLng || !destLat || !destLng) {
    return NextResponse.json(
      { error: "Missing coordinates" },
      { status: 400 }
    );
  }

  // 1. Try the exact Delix mobile app routing endpoint
  try {
    const delixUrl = `https://delixbackend.chauffy-mali.com/api/v1/config/direction-api?origin_lat=${encodeURIComponent(
      originLat
    )}&origin_lng=${encodeURIComponent(
      originLng
    )}&destination_lat=${encodeURIComponent(
      destLat
    )}&destination_lng=${encodeURIComponent(destLng)}&mode=drive`;

    const res = await fetch(delixUrl, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const route = data?.routes?.[0];
      if (route?.polyline?.encodedPolyline) {
        const coordinates = decodePolyline(route.polyline.encodedPolyline);
        const distanceMeters = Number(route.distanceMeters ?? 0);
        const durationSeconds = Number(
          String(route.duration ?? "0s").replace("s", "")
        );
        return NextResponse.json({
          source: "delix-direction-api",
          coordinates,
          distanceMeters,
          durationSeconds,
        });
      }
    }
  } catch {
    // Fallback to OSRM below
  }

  // 2. Fallback to OSRM real road routing in Bamako
  try {
    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${originLng},${originLat};${destLng},${destLat}?overview=full&geometries=geojson`;
    const osrmRes = await fetch(osrmUrl, { cache: "no-store" });
    if (osrmRes.ok) {
      const osrmData = await osrmRes.json();
      const route = osrmData?.routes?.[0];
      if (route?.geometry?.coordinates) {
        const coordinates: [number, number][] = route.geometry.coordinates.map(
          ([lng, lat]: [number, number]) => [lat, lng]
        );
        return NextResponse.json({
          source: "osrm",
          coordinates,
          distanceMeters: Math.round(route.distance ?? 0),
          durationSeconds: Math.round(route.duration ?? 0),
        });
      }
    }
  } catch {
    // Final direct line fallback
  }

  return NextResponse.json({
    source: "direct",
    coordinates: [
      [Number(originLat), Number(originLng)],
      [Number(destLat), Number(destLng)],
    ],
    distanceMeters: 0,
    durationSeconds: 0,
  });
}
