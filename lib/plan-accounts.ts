// Instagram accounts the feed planner can switch between. Each has its own board
// (drafts, blanks, order, grid shift) and its own Graph API token. Safe to import
// on the client: only env var names live here, never their values.
export interface PlanAccount {
  id: string
  handle: string
  boardKey: string
  tokenEnv: string
  userIdEnv: string
}

export const PLAN_ACCOUNTS: PlanAccount[] = [
  {
    id: 'marlizzlle',
    handle: 'marlizzlle',
    // Original single-account board, kept so Marla's existing plan carries over
    boardKey: 'marla-feed',
    tokenEnv: 'INSTAGRAM_ACCESS_TOKEN',
    userIdEnv: 'INSTAGRAM_USER_ID',
  },
  {
    id: 'mic7aelr',
    handle: 'mic7aelr',
    boardKey: 'mic7aelr-feed',
    tokenEnv: 'INSTAGRAM_ACCESS_TOKEN_MIC7AELR',
    userIdEnv: 'INSTAGRAM_USER_ID_MIC7AELR',
  },
]

export const DEFAULT_PLAN_ACCOUNT = PLAN_ACCOUNTS[0]

export function findPlanAccount(id: string | null | undefined): PlanAccount | null {
  if (!id) return DEFAULT_PLAN_ACCOUNT
  return PLAN_ACCOUNTS.find(account => account.id === id) ?? null
}

// Reads ?account= from an API request; null means an unknown account was asked for
export function planAccountFromRequest(request: Request): PlanAccount | null {
  return findPlanAccount(new URL(request.url).searchParams.get('account'))
}
