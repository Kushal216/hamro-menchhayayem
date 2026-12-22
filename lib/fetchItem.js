function getApiBase() {
  if (typeof window !== 'undefined') {
    return process.env.NEXT_PUBLIC_API_BASE_URL || '/api/v1';
  }

  return process.env.API_BASE_URL || '';
}

async function fetchResource(route, id, { signal } = {}) {
  const isServer = typeof window === 'undefined';
  const resourcePath = id
    ? `${route}/${encodeURIComponent(id)}`
    : route;
  const response = await fetch(`${getApiBase()}/${resourcePath}`, {
    ...(signal ? { signal } : {}),
    ...(isServer ? { next: { revalidate: id ? 600 : 3600 } } : { cache: 'no-store' }),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${resourcePath} (HTTP ${response.status})`
    );
  }

  return response.json();
}

export async function fetchItem(route, id, options) {
  return fetchResource(route, id, options);
}

export default async function fetchData(route, options) {
  return fetchResource(route, null, options);
}
