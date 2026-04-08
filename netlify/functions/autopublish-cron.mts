// Netlify Scheduled Function — runs every hour
// Calls the auto-publish API to process the next queued topic

export default async () => {
  const siteUrl = process.env.URL || process.env.DEPLOY_PRIME_URL || 'https://gustoov.com';

  try {
    const response = await fetch(`${siteUrl}/api/autopublish`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-cron-secret': process.env.CRON_SECRET || '',
      },
    });

    const data = await response.json();
    console.log('Auto-publish result:', data);
  } catch (error) {
    console.error('Auto-publish cron error:', error);
  }
};

export const config = {
  schedule: "0 * * * *", // Every hour
};
