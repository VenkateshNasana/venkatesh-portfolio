const GITHUB_API_BASE = 'https://api.github.com';

/**
 * Fetch public GitHub user profile and latest updated public repositories.
 * No API token is required; rate limits (HTTP 403/429) are handled gracefully.
 */
export async function fetchGitHubPortfolioData(username, signal) {
  const headers = {
    Accept: 'application/vnd.github+json',
  };

  const [userResponse, reposResponse] = await Promise.all([
    fetch(`${GITHUB_API_BASE}/users/${encodeURIComponent(username)}`, {
      headers,
      signal,
    }),
    fetch(
      `${GITHUB_API_BASE}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
      {
        headers,
        signal,
      }
    ),
  ]);

  const checkRateLimit = (response) => {
    if (response.status === 403 || response.status === 429) {
      const resetHeader = response.headers.get('X-RateLimit-Reset');
      const resetTime = resetHeader
        ? new Date(Number(resetHeader) * 1000).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })
        : null;
      const err = new Error(
        resetTime
          ? `GitHub public API rate limit reached. Please try again after ${resetTime} or visit GitHub directly.`
          : 'GitHub public API rate limit reached. Please visit the GitHub profile directly.'
      );
      err.code = 'RATE_LIMIT';
      throw err;
    }
  };

  checkRateLimit(userResponse);
  checkRateLimit(reposResponse);

  if (!userResponse.ok) {
    throw new Error(`Unable to load GitHub profile (HTTP ${userResponse.status}).`);
  }

  if (!reposResponse.ok) {
    throw new Error(`Unable to load GitHub repositories (HTTP ${reposResponse.status}).`);
  }

  const profile = await userResponse.json();
  const repositories = await reposResponse.json();

  return {
    profile: {
      login: profile.login,
      name: profile.name,
      htmlUrl: profile.html_url,
      bio: profile.bio,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
    },
    repositories: Array.isArray(repositories)
      ? repositories.map((repo) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description,
          language: repo.language,
          stargazersCount: repo.stargazers_count,
          forksCount: repo.forks_count,
          htmlUrl: repo.html_url,
          updatedAt: repo.updated_at,
          fork: repo.fork,
        }))
      : [],
  };
}
