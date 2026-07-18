import { NextResponse } from 'next/server';

// Prevent Vercel from caching this route as static during build
export const dynamic = 'force-dynamic';

export async function GET() {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;
  const teamId = process.env.VERCEL_TEAM_ID;

  if (!token || !projectId) {
    return NextResponse.json(
      { error: 'Vercel Web Analytics API is not configured' },
      { status: 400 },
    );
  }

  try {
    const params = new URLSearchParams({ projectId });
    if (teamId) params.set('teamId', teamId);

    const response = await fetch(
      `https://api.vercel.com/v1/query/web-analytics/visits/count?${params}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
        cache: 'no-store',
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch stats from Vercel Web Analytics' },
        { status: response.status },
      );
    }

    const data = (await response.json()) as {
      data?: { visitors?: number };
    };
    const visitors = data.data?.visitors;

    if (typeof visitors !== 'number') {
      return NextResponse.json(
        { error: 'Vercel Web Analytics returned an invalid response' },
        { status: 502 },
      );
    }

    return NextResponse.json({ visitors });
  } catch (error) {
    console.error('Error fetching Vercel Web Analytics stats:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
