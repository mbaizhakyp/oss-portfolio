// Add GitHub organization logins here if ownership changes.
export const ownedOrganizations = []
export function eligible(pr,orgs=ownedOrganizations){
  const repo=pr?.repository
  return repo?.visibility==='PUBLIC' && !!repo.owner?.login &&
    !['mbaizhakyp',...orgs].some(o=>o.toLowerCase()===repo.owner.login.toLowerCase())
}
