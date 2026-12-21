import {writeFile} from 'node:fs/promises'
import {eligible} from './filter.mjs'
const query = `query($cursor:String){
  user(login:"mbaizhakyp"){
    pullRequests(first:75,after:$cursor,orderBy:{field:CREATED_AT,direction:DESC}){
      nodes {number title state isDraft createdAt additions deletions
        repository {nameWithOwner visibility owner{login avatarUrl(size:96)}}}
      pageInfo{hasNextPage endCursor}
    }
  }
}`
if(!process.env.GH_TOKEN) throw Error('Missing GH_TOKEN')
let cursor=null
const prs=[]
do {
  const res=await fetch('https://api.github.com/graphql',{
    method:'POST',headers:{Authorization:'Bearer '+process.env.GH_TOKEN,'Content-Type':'application/json'},
    body:JSON.stringify({query,variables:{cursor}}),signal:AbortSignal.timeout(30000)
  })
  if(!res.ok) throw Error('GitHub HTTP '+res.status)
  const {data,errors}=await res.json()
  if(errors) throw Error(errors[0].message)
  const {nodes,pageInfo}=data.user.pullRequests
  prs.push(...nodes.filter(p=>eligible(p)))
  cursor=pageInfo.hasNextPage?pageInfo.endCursor:null
}while(cursor)
if(!prs.length) throw Error('Unexpected empty result, preserving snapshot')
await writeFile('public/contributions.json',JSON.stringify({synced:new Date().toISOString(),prs},null,2)+'\n')
console.log('Public external PRs:',prs.length)
