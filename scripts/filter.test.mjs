import {test} from 'node:test'
import assert from 'node:assert/strict'
import {eligible} from './filter.mjs'
test('only external public repositories are eligible',()=>{
 const check=(login,visibility='PUBLIC')=>eligible({repository:{owner:{login},visibility}},['owned'])
 assert.equal(check('Owned'),false)
 assert.equal(check('MBAIZHAKYP'),false)
 assert.equal(check('other','PRIVATE'),false)
 assert.equal(check('other','INTERNAL'),false)
 assert.equal(check('s-hacks'),true)
 assert.equal(eligible(null),false)
})
