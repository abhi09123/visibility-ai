// Netlify Scheduled Function — runs every hour
// Calls the auto-publish API to process the next queued topic

export default async () => {
  const siteUrl = process.env.URL || process.env.DEPLOY_PRIME_URL || 'https://animated-buttercream-67c8b9.netlify.app';

  try {
    const response = await fetch(`${siteUrl}/api/autopublish`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
